from flask import Flask, request, jsonify, render_template, send_from_directory, session
import os
import sys
import io
import contextlib
import traceback
import re
import json
import ast
import time
import importlib.util
from contextlib import redirect_stdout, redirect_stderr
from functools import wraps

app = Flask(__name__, static_folder='.', static_url_path='')
app.secret_key = 'im_good_developer_secret_key'

# Danh sách các màn chơi và giải pháp
levels = [
    {
        "id": 1,
        "title": "Hello World",
        "description": "Viết một hàm trả về chuỗi 'Hello, World!'",
        "difficulty": "Dễ",
        "initial_code": "def hello_world():\n    # Viết code của bạn ở đây\n    pass",
        "solution": "def hello_world():\n    return 'Hello, World!'",
        "test_cases": [{"input": [], "expected": "Hello, World!"}],
        "hint": "Sử dụng từ khóa 'return' để trả về một chuỗi."
    },
    {
        "id": 2,
        "title": "Tổng hai số",
        "description": "Viết một hàm nhận vào hai số và trả về tổng của chúng.",
        "difficulty": "Dễ",
        "initial_code": "def add(a, b):\n    # Viết code của bạn ở đây\n    pass",
        "solution": "def add(a, b):\n    return a + b",
        "test_cases": [
            {"input": [1, 2], "expected": 3},
            {"input": [0, 0], "expected": 0},
            {"input": [-1, 1], "expected": 0},
            {"input": [10, 20], "expected": 30}
        ],
        "hint": "Sử dụng toán tử '+' để cộng hai số."
    },
    # Thêm các màn chơi khác ở đây
]

@app.route('/')
def index():
    return send_from_directory('.', 'index.html')

@app.route('/api/levels', methods=['GET'])
def get_levels():
    # Trả về danh sách các màn chơi (không bao gồm solution)
    levels_data = []
    for level in levels:
        level_info = {
            "id": level["id"],
            "title": level["title"],
            "description": level["description"],
            "difficulty": level["difficulty"],
            "initial_code": level["initial_code"],
            "hint": level["hint"]
        }
        levels_data.append(level_info)
    return jsonify(levels_data)

@app.route('/api/algorithm_levels', methods=['GET'])
def get_algorithm_levels():
    # Đọc danh sách các màn chơi thuật toán từ các file
    try:
        all_levels = []
        
        # Đọc từ các file algorithm_levels_*.json
        for i in range(1, 5):
            file_path = f'static/js/algorithm_levels_{i}.json'
            if os.path.exists(file_path):
                with open(file_path, 'r', encoding='utf-8') as f:
                    levels = json.load(f)
                    all_levels.extend(levels)
        
        return jsonify(all_levels)
    except Exception as e:
        return jsonify([])

@app.route('/api/level/<int:level_id>', methods=['GET'])
def get_level(level_id):
    # Tìm màn chơi theo ID
    level = next((l for l in levels if l["id"] == level_id), None)
    if not level:
        return jsonify({"success": False, "error": "Không tìm thấy màn chơi"})
    
    # Trả về thông tin màn chơi (không bao gồm solution)
    level_info = {
        "id": level["id"],
        "title": level["title"],
        "description": level["description"],
        "difficulty": level["difficulty"],
        "initial_code": level["initial_code"],
        "hint": level["hint"]
    }
    return jsonify(level_info)

@app.route('/api/check_code', methods=['POST'])
def check_code():
    data = request.json
    user_code = data.get('code', '')
    level_id = data.get('level_id', 1)
    
    # Tìm màn chơi theo ID
    level = next((l for l in levels if l["id"] == level_id), None)
    if not level:
        return jsonify({"success": False, "error": "Không tìm thấy màn chơi"})
    
    # Kiểm tra code
    try:
        start_time = time.time()
        result = run_code(user_code, level)
        execution_time = time.time() - start_time
        
        # Nếu thành công, lưu tiến trình
        if result["success"]:
            save_progress(level_id)
            result["execution_time"] = round(execution_time * 1000, 2)  # Chuyển đổi sang ms
        
        return jsonify(result)
    except Exception as e:
        return jsonify({"success": False, "error": str(e)})

@app.route('/api/check_algorithm_code', methods=['POST'])
def check_algorithm_code():
    data = request.json
    user_code = data.get('code', '')
    level_id = data.get('level_id', 1)
    
    # Đọc danh sách màn chơi thuật toán
    try:
        with open('static/js/algorithm_levels.json', 'r', encoding='utf-8') as f:
            algorithm_levels = json.load(f)
    except Exception as e:
        return jsonify({'success': False, 'error': f'Không thể đọc danh sách màn chơi: {str(e)}'})
    
    # Tìm màn chơi tương ứng
    level = next((l for l in algorithm_levels if l['id'] == level_id), None)
    if not level:
        return jsonify({'success': False, 'error': 'Không tìm thấy màn chơi'})
    
    # Kiểm tra code
    try:
        # Tạo module tạm thời để chạy code
        spec = importlib.util.spec_from_loader('user_code', loader=None)
        user_module = importlib.util.module_from_spec(spec)
        sys.modules['user_code'] = user_module
        
        # Thực thi code trong module
        exec(user_code, user_module.__dict__)
        
        # Kiểm tra kết quả với test cases
        results = []
        all_passed = True
        
        for test_case in level['test_cases']:
            input_data = test_case['input']
            expected = test_case['expected']
            
            # Lấy tên hàm từ code
            function_match = re.search(r'def\s+(\w+)', user_code)
            if not function_match:
                return jsonify({'success': False, 'error': 'Không tìm thấy định nghĩa hàm'})
            
            function_name = function_match.group(1)
            
            # Kiểm tra hàm có tồn tại không
            if not hasattr(user_module, function_name):
                return jsonify({'success': False, 'error': f'Không tìm thấy hàm {function_name}'})
            
            # Gọi hàm với input
            function = getattr(user_module, function_name)
            
            # Bắt output và lỗi
            f_out = io.StringIO()
            f_err = io.StringIO()
            
            with redirect_stdout(f_out), redirect_stderr(f_err):
                if isinstance(input_data, list):
                    output = function(*input_data)
                elif isinstance(input_data, dict):
                    output = function(**input_data)
                else:
                    output = function(input_data)
            
            # Kiểm tra lỗi
            stderr = f_err.getvalue().strip()
            if stderr:
                return jsonify({
                    'success': False,
                    'error': f'Lỗi khi chạy code: {stderr}',
                    'test_case': input_data
                })
            
            # Kiểm tra kết quả
            passed = output == expected
            results.append({
                "input": input_data,
                "expected": expected,
                "actual": output,
                "passed": passed
            })
            
            if not passed:
                all_passed = False
        
        # Đánh giá chất lượng code
        code_quality = analyze_code_quality(user_code, level)
        
        return jsonify({
            'success': all_passed,
            'results': results,
            'code_quality': code_quality
        })
    
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)})

@app.route('/api/progress', methods=['GET'])
def get_progress():
    # Lấy tiến trình của người chơi
    progress = session.get('progress', {})
    return jsonify(progress)

def save_progress(level_id):
    # Lưu tiến trình của người chơi
    progress = session.get('progress', {})
    progress[str(level_id)] = {
        "completed": True,
        "completed_at": time.time()
    }
    session['progress'] = progress

def run_code(code, level):
    # Kiểm tra code có chứa các lệnh nguy hiểm không
    if is_dangerous_code(code):
        return {"success": False, "error": "Code chứa các lệnh không an toàn"}
    
    # Kiểm tra cú pháp code
    try:
        ast.parse(code)
    except SyntaxError as e:
        return {
            "success": False, 
            "error": f"Lỗi cú pháp: {str(e)}",
            "line": e.lineno,
            "column": e.offset
        }
    
    # Phân tích code để kiểm tra logic
    code_quality = analyze_code_quality(code, level)
    
    # Chạy code và kiểm tra kết quả
    results = []
    all_passed = True
    
    for test_case in level["test_cases"]:
        # Chạy code với input
        output = execute_code(code, test_case["input"])
        
        # So sánh output với expected_output
        expected = test_case["expected_output"]
        passed = output.strip() == expected.strip()
        
        results.append({
            "input": test_case["input"],
            "expected_output": expected,
            "actual_output": output,
            "passed": passed
        })
        
        if not passed:
            all_passed = False
    
    return {
        "success": all_passed,
        "results": results,
        "code_quality": code_quality
    }

def analyze_code_quality(code, level):
    """Phân tích chất lượng code và đưa ra gợi ý cải thiện"""
    quality_report = {
        "score": 10,  # Điểm mặc định
        "suggestions": []
    }
    
    # Kiểm tra độ dài code
    if len(code) > 500:
        quality_report["score"] -= 1
        quality_report["suggestions"].append("Code quá dài, hãy cố gắng viết ngắn gọn hơn")
    
    # Kiểm tra số lượng dòng trống
    blank_lines = len([line for line in code.split('\n') if line.strip() == ''])
    if blank_lines > 5:
        quality_report["score"] -= 1
        quality_report["suggestions"].append("Quá nhiều dòng trống")
    
    # Kiểm tra tên biến
    try:
        tree = ast.parse(code)
        for node in ast.walk(tree):
            # Kiểm tra tên biến quá ngắn
            if isinstance(node, ast.Name) and len(node.id) == 1 and node.id not in ['i', 'j', 'k', 'n', 'x', 'y']:
                quality_report["score"] -= 1
                quality_report["suggestions"].append(f"Tên biến '{node.id}' quá ngắn, nên đặt tên có ý nghĩa hơn")
                break
    except:
        pass
    
    # Kiểm tra solution
    if level["solution"] in code:
        quality_report["score"] = 0
        quality_report["suggestions"] = ["Bạn đã sao chép đáp án!"]
    
    # Giới hạn điểm thấp nhất là 0
    quality_report["score"] = max(0, quality_report["score"])
    
    return quality_report

def execute_code(code, input_data):
    # Tạo một buffer để lưu output
    buffer = io.StringIO()
    
    # Lưu stdin và stdout hiện tại
    old_stdin = sys.stdin
    old_stdout = sys.stdout
    
    try:
        # Chuyển hướng stdin và stdout
        sys.stdin = io.StringIO(input_data)
        sys.stdout = buffer
        
        # Thực thi code
        exec(code)
        
        # Lấy output
        output = buffer.getvalue()
        return output
    except Exception as e:
        # Trả về lỗi nếu có
        return f"Error: {str(e)}\n{traceback.format_exc()}"
    finally:
        # Khôi phục stdin và stdout
        sys.stdin = old_stdin
        sys.stdout = old_stdout

def is_dangerous_code(code):
    # Danh sách các lệnh nguy hiểm
    dangerous_patterns = [
        r'import\s+os',
        r'import\s+sys',
        r'import\s+subprocess',
        r'import\s+shutil',
        r'__import__\(',
        r'eval\(',
        r'exec\(',
        r'os\.',
        r'sys\.',
        r'subprocess\.',
        r'open\(',
        r'file\(',
        r'shutil\.',
    ]
    
    # Kiểm tra code có chứa các lệnh nguy hiểm không
    for pattern in dangerous_patterns:
        if re.search(pattern, code):
            return True
    
    return False

if __name__ == '__main__':
    app.run(debug=True, port=5000)