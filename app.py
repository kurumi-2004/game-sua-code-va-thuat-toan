from flask import Flask, render_template, jsonify, request, send_from_directory
import json
import os
import shutil
import subprocess
import tempfile

app = Flask(__name__)

# Đường dẫn đến thư mục chứa các file JSON
ALGORITHM_LEVELS_PATH = 'static/js/algorithm_levels_2.json'

# Tạo cấu trúc thư mục static nếu chưa tồn tại
def setup_static_folders():
    # Tạo thư mục static nếu chưa tồn tại
    if not os.path.exists('static'):
        os.makedirs('static')
    
    # Tạo các thư mục con trong static
    for folder in ['js', 'css']:
        if not os.path.exists(f'static/{folder}'):
            os.makedirs(f'static/{folder}')
    
    # Di chuyển các file từ thư mục gốc vào static nếu cần
    if os.path.exists('js'):
        for js_file in os.listdir('js'):
            if not os.path.exists(f'static/js/{js_file}'):
                shutil.copy2(f'js/{js_file}', f'static/js/{js_file}')
    
    if os.path.exists('css'):
        for css_file in os.listdir('css'):
            if not os.path.exists(f'static/css/{css_file}'):
                shutil.copy2(f'css/{css_file}', f'static/css/{css_file}')

# Gọi hàm setup ngay khi khởi động
setup_static_folders()

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/api/algorithm_levels')
def get_algorithm_levels():
    try:
        # Tạo dữ liệu mẫu nếu file không tồn tại
        if not os.path.exists(ALGORITHM_LEVELS_PATH):
            os.makedirs(os.path.dirname(ALGORITHM_LEVELS_PATH), exist_ok=True)
            sample_data = [
                {
                    "id": 1,
                    "title": "Tìm số lớn nhất",
                    "description": "Viết hàm tìm số lớn nhất trong một danh sách số nguyên.",
                    "difficulty": "Dễ",
                    "hint": "Sử dụng vòng lặp hoặc hàm max() của Python",
                    "initial_code": "def find_max(numbers):\n    # Viết code của bạn ở đây\n    pass\n\n# Ví dụ sử dụng\nprint(find_max([5, 9, 3, 7, 2, 8]))",
                    "test_cases": [
                        {"input": [5, 9, 3, 7, 2, 8], "expected": 9},
                        {"input": [1, 2, 3, 4, 5], "expected": 5},
                        {"input": [-5, -2, -8, -1], "expected": -1}
                    ]
                },
                {
                    "id": 2,
                    "title": "Kiểm tra số nguyên tố",
                    "description": "Viết hàm kiểm tra một số có phải là số nguyên tố hay không.",
                    "difficulty": "Trung bình",
                    "hint": "Số nguyên tố chỉ chia hết cho 1 và chính nó",
                    "initial_code": "def is_prime(n):\n    # Viết code của bạn ở đây\n    pass\n\n# Ví dụ sử dụng\nprint(is_prime(7))",
                    "test_cases": [
                        {"input": 7, "expected": True},
                        {"input": 10, "expected": False},
                        {"input": 2, "expected": True},
                        {"input": 1, "expected": False}
                    ]
                },
                {
                    "id": 3,
                    "title": "Đảo ngược chuỗi",
                    "description": "Viết hàm đảo ngược một chuỗi không sử dụng hàm có sẵn.",
                    "difficulty": "Dễ",
                    "hint": "Sử dụng vòng lặp hoặc slicing trong Python",
                    "initial_code": "def reverse_string(s):\n    # Viết code của bạn ở đây\n    pass\n\n# Ví dụ sử dụng\nprint(reverse_string('hello'))",
                    "test_cases": [
                        {"input": "hello", "expected": "olleh"},
                        {"input": "python", "expected": "nohtyp"},
                        {"input": "a", "expected": "a"},
                        {"input": "", "expected": ""}
                    ]
                }
            ]
            with open(ALGORITHM_LEVELS_PATH, 'w', encoding='utf-8') as file:
                json.dump(sample_data, file, ensure_ascii=False, indent=4)
            return jsonify(sample_data)
            
        with open(ALGORITHM_LEVELS_PATH, 'r', encoding='utf-8') as file:
            data = json.load(file)
        return jsonify(data)
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/check_algorithm_code', methods=['POST'])
def check_algorithm_code():
    try:
        data = request.json
        code = data.get('code', '')
        level_id = data.get('level_id', 1)
        
        # Lấy thông tin màn chơi
        with open(ALGORITHM_LEVELS_PATH, 'r', encoding='utf-8') as file:
            levels = json.load(file)
        
        level = next((l for l in levels if l['id'] == level_id), None)
        if not level:
            return jsonify({'success': False, 'message': 'Không tìm thấy màn chơi'}), 404
        
        # Tạo file tạm để chạy code
        with tempfile.NamedTemporaryFile(suffix='.py', delete=False, mode='w') as temp_file:
            temp_file.write(code)
            temp_file_path = temp_file.name
        
        # Chạy code và kiểm tra kết quả
        results = []
        all_passed = True
        
        for test_case in level.get('test_cases', []):
            try:
                # Tạo file test tạm thời
                with tempfile.NamedTemporaryFile(suffix='.py', delete=False, mode='w') as test_file:
                    # Tạo code test dựa trên loại input
                    if isinstance(test_case['input'], list):
                        test_code = f"""
import sys
sys.path.append('{os.path.dirname(temp_file_path)}')
import {os.path.basename(temp_file_path)[:-3]} as solution
result = solution.{level['initial_code'].split('def ')[1].split('(')[0]}({test_case['input']})
print(result)
"""
                    else:
                        test_code = f"""
import sys
sys.path.append('{os.path.dirname(temp_file_path)}')
import {os.path.basename(temp_file_path)[:-3]} as solution
result = solution.{level['initial_code'].split('def ')[1].split('(')[0]}({test_case['input']})
print(result)
"""
                    test_file.write(test_code)
                    test_file_path = test_file.name
                
                # Chạy test
                process = subprocess.run(['python', test_file_path], capture_output=True, text=True, timeout=5)
                
                # Kiểm tra kết quả
                output = process.stdout.strip()
                expected = str(test_case['expected'])
                
                # So sánh kết quả
                passed = output == expected
                if not passed:
                    all_passed = False
                
                results.append({
                    'input': test_case['input'],
                    'expected': test_case['expected'],
                    'output': output,
                    'passed': passed
                })
                
                # Xóa file test
                os.unlink(test_file_path)
                
            except Exception as e:
                all_passed = False
                results.append({
                    'input': test_case['input'],
                    'expected': test_case['expected'],
                    'output': str(e),
                    'passed': False
                })
        
        # Xóa file tạm
        os.unlink(temp_file_path)
        
        return jsonify({
            'success': all_passed,
            'message': 'Tất cả test case đều đúng!' if all_passed else 'Có lỗi trong code của bạn',
            'results': results
        })
        
    except Exception as e:
        return jsonify({'success': False, 'message': f'Lỗi: {str(e)}'}), 500

@app.route('/static/<path:path>')
def serve_static(path):
    return send_from_directory('static', path)

if __name__ == '__main__':
    app.run(debug=True, port=5000)