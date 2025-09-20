// Khởi tạo biến cho game thuật toán
let currentAlgorithmLevel = 1;
let algorithmScore = 0;
let completedAlgorithmLevels = [];
let algorithmEditor;

document.addEventListener('DOMContentLoaded', function() {
    // Khởi tạo game khi tab thuật toán được chọn
    const tabButtons = document.querySelectorAll('.tab');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            if (this.getAttribute('data-tab') === 'algorithm') {
                initAlgorithmGame();
            }
        });
    });
    
    // Nếu tab thuật toán đang active, khởi tạo ngay
    if (document.querySelector('.tab[data-tab="algorithm"].active')) {
        initAlgorithmGame();
    }
});

// Khởi tạo game thuật toán
function initAlgorithmGame() {
    // Khởi tạo editor với CodeMirror
    algorithmEditor = CodeMirror.fromTextArea(document.getElementById('algorithm-code-editor'), {
        lineNumbers: true,
        mode: 'python',
        theme: 'dracula',
        lineWrapping: true,
        indentUnit: 4,
        tabSize: 4,
        autoCloseBrackets: true,
        matchBrackets: true
    });

    // Tạo danh sách màn chơi
    createAlgorithmLevelList();
    
    // Tải màn chơi đầu tiên
    loadAlgorithmLevel(1);
    
    // Thiết lập sự kiện cho các nút
    document.getElementById('algorithm-run-button').addEventListener('click', submitAlgorithmCode);
    document.getElementById('algorithm-hint-button').addEventListener('click', toggleAlgorithmHint);
    document.getElementById('algorithm-next-level').addEventListener('click', () => {
        loadAlgorithmLevel(currentAlgorithmLevel + 1);
    });
    document.getElementById('algorithm-prev-level').addEventListener('click', () => {
        if (currentAlgorithmLevel > 1) {
            loadAlgorithmLevel(currentAlgorithmLevel - 1);
        }
    });
    document.getElementById('algorithm-reset-button').addEventListener('click', () => {
        resetAlgorithmLevel(currentAlgorithmLevel);
    });
    
    // Thêm hiệu ứng animation
    addAlgorithmAnimations();
    
    // Tải tiến trình người chơi
    loadAlgorithmUserProgress();
}

// Tạo danh sách màn chơi
function createAlgorithmLevelList() {
    const levelList = document.getElementById('algorithm-level-list');
    if (!levelList) return;
    
    levelList.innerHTML = '';
    
    // Tải tất cả các màn chơi từ các file JSON
    fetch('/api/algorithm_levels')
        .then(response => response.json())
        .then(data => {
            data.forEach(level => {
                const levelItem = document.createElement('div');
                levelItem.className = 'level-item';
                levelItem.textContent = level.id;
                
                // Đánh dấu màn chơi đã hoàn thành
                if (completedAlgorithmLevels.includes(level.id) || 
                    (window.userProgress && window.userProgress['algorithm_' + level.id])) {
                    levelItem.classList.add('completed');
                    levelItem.title = `Màn ${level.id}: ${level.title} (Đã hoàn thành)`;
                } else {
                    levelItem.title = `Màn ${level.id}: ${level.title} (${level.difficulty})`;
                }
                
                // Thêm badge hiển thị độ khó
                const difficultyBadge = document.createElement('span');
                difficultyBadge.className = 'difficulty-badge ' + level.difficulty.toLowerCase().replace(' ', '-');
                difficultyBadge.textContent = level.difficulty.charAt(0);
                levelItem.appendChild(difficultyBadge);
                
                // Thêm sự kiện click để chuyển màn
                levelItem.addEventListener('click', () => {
                    loadAlgorithmLevel(level.id);
                });
                
                levelList.appendChild(levelItem);
            });
            
            // Tải màn chơi đầu tiên sau khi đã tạo danh sách
            if (data.length > 0) {
                loadAlgorithmLevel(1);
            }
        })
        .catch(error => {
            console.error('Lỗi khi tải danh sách màn chơi thuật toán:', error);
        });
}

// Tải màn chơi
function loadAlgorithmLevel(levelId) {
    // Tải dữ liệu màn chơi từ API
    fetch('/api/algorithm_levels')
        .then(response => response.json())
        .then(data => {
            // Kiểm tra màn chơi hợp lệ
            if (levelId < 1 || levelId > data.length) {
                return;
            }
            
            currentAlgorithmLevel = levelId;
            const level = data.find(l => l.id === levelId);
            
            if (!level) {
                console.error('Không tìm thấy màn chơi với ID:', levelId);
                return;
            }
            
            // Cập nhật giao diện
            document.getElementById('algorithm-level-title').textContent = `Màn ${level.id}: ${level.title}`;
            document.getElementById('algorithm-level-description').textContent = level.description;
            
            // Cập nhật code
            algorithmEditor.setValue(level.initial_code || '# Viết code của bạn ở đây');
            
            // Ẩn kết quả và gợi ý
            document.getElementById('algorithm-result-container').style.display = 'none';
            document.getElementById('algorithm-hint-container').style.display = 'none';
            document.getElementById('algorithm-hint-text').textContent = level.hint || 'Không có gợi ý cho màn này.';
            
            // Cập nhật danh sách màn chơi
            updateAlgorithmLevelList();
            
            // Ẩn nút "Tiếp theo" nếu là màn cuối
            document.getElementById('algorithm-next-level').disabled = (currentAlgorithmLevel === data.length);
            
            // Thêm class algorithm-mode cho body để áp dụng style riêng
            document.body.classList.add('algorithm-mode');
        })
        .catch(error => {
            console.error('Lỗi khi tải màn chơi thuật toán:', error);
        });
}

// Cập nhật danh sách màn chơi
function updateAlgorithmLevelList() {
    const levelItems = document.querySelectorAll('#algorithm-level-list .level-item');
    levelItems.forEach(item => {
        item.classList.remove('current');
        if (parseInt(item.textContent) === currentAlgorithmLevel) {
            item.classList.add('current');
        }
    });
}

// Gửi code để kiểm tra
function submitAlgorithmCode() {
    const code = algorithmEditor.getValue();
    const submitBtn = document.getElementById('algorithm-run-button');
    
    // Thêm hiệu ứng loading
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span class="loading-spinner"></span> Đang kiểm tra...';
    
    // Gửi code lên server để kiểm tra
    fetch('/api/check_algorithm_code', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            code: code,
            level_id: currentAlgorithmLevel
        })
    })
    .then(response => response.json())
    .then(data => {
        // Hiển thị kết quả
        displayAlgorithmResult(data);
        
        // Nếu thành công, đánh dấu màn chơi đã hoàn thành
        if (data.success && !completedAlgorithmLevels.includes(currentAlgorithmLevel)) {
            completedAlgorithmLevels.push(currentAlgorithmLevel);
            algorithmScore += 10; // Điểm cố định cho mỗi màn
            document.getElementById('algorithm-score').textContent = algorithmScore;
            updateAlgorithmLevelList();
            
            // Lưu tiến trình
            saveAlgorithmUserProgress(currentAlgorithmLevel);
        }
        
        // Khôi phục nút
        submitBtn.disabled = false;
        submitBtn.innerHTML = 'Chạy Code';
    })
    .catch(error => {
        console.error('Lỗi khi gửi code:', error);
        document.getElementById('algorithm-result').innerHTML = `<div class="error">Lỗi: ${error.message}</div>`;
        
        // Khôi phục nút
          submitBtn.disabled = false;
          submitBtn.innerHTML = 'Chạy Code';
      })
      .catch(error => {
          console.error('Lỗi khi gửi code:', error);
          submitBtn.disabled = false;
          submitBtn.innerHTML = 'Chạy Code';
      });
 }

 // Hiển thị kết quả
function displayAlgorithmResult(data) {
    const resultContainer = document.getElementById('algorithm-result');
    resultContainer.innerHTML = '';
    
    // Hiển thị thông báo chính
    const messageDiv = document.createElement('div');
    messageDiv.className = data.success ? 'success' : 'error';
    messageDiv.textContent = data.message;
    resultContainer.appendChild(messageDiv);
    
    // Hiển thị kết quả chi tiết
    if (data.results && data.results.length > 0) {
        const resultsTable = document.createElement('table');
        resultsTable.className = 'results-table';
        
        // Tạo header
        const headerRow = document.createElement('tr');
        ['Input', 'Expected', 'Output', 'Status'].forEach(text => {
            const th = document.createElement('th');
            th.textContent = text;
            headerRow.appendChild(th);
        });
        resultsTable.appendChild(headerRow);
        
        // Thêm các kết quả
        data.results.forEach(result => {
            const row = document.createElement('tr');
            
            // Input
            const inputCell = document.createElement('td');
            inputCell.textContent = JSON.stringify(result.input);
            row.appendChild(inputCell);
            
            // Expected
            const expectedCell = document.createElement('td');
            expectedCell.textContent = JSON.stringify(result.expected);
            row.appendChild(expectedCell);
            
            // Output
            const outputCell = document.createElement('td');
            outputCell.textContent = result.output;
            row.appendChild(outputCell);
            
            // Status
            const statusCell = document.createElement('td');
            statusCell.className = result.passed ? 'passed' : 'failed';
            statusCell.textContent = result.passed ? 'Đúng' : 'Sai';
            row.appendChild(statusCell);
            
            resultsTable.appendChild(row);
        });
        
        resultContainer.appendChild(resultsTable);
    }
    
    // Hiển thị container
     document.getElementById('algorithm-result-container').style.display = 'block';
}

// Hiển thị đánh giá chất lượng code
function displayAlgorithmCodeQuality(codeQuality) {
    // Chức năng này sẽ được phát triển sau
}

// Hiển thị/ẩn gợi ý - đã được định nghĩa ở trên

// Lưu tiến trình người chơi
function saveAlgorithmUserProgress(levelId) {
    if (!window.userProgress) {
        window.userProgress = {};
    }
    window.userProgress['algorithm_' + levelId] = true;
    localStorage.setItem('userProgress', JSON.stringify(window.userProgress));
}

// Tải tiến trình người chơi
function loadAlgorithmUserProgress() {
    const savedProgress = localStorage.getItem('userProgress');
    if (savedProgress) {
        window.userProgress = JSON.parse(savedProgress);
        
        // Cập nhật danh sách màn chơi đã hoàn thành
        for (const key in window.userProgress) {
            if (key.startsWith('algorithm_')) {
                const levelId = parseInt(key.replace('algorithm_', ''));
                if (!completedAlgorithmLevels.includes(levelId)) {
                    completedAlgorithmLevels.push(levelId);
                }
            }
        }
        
        // Cập nhật điểm
        algorithmScore = completedAlgorithmLevels.length * 10;
        document.getElementById('algorithm-score').textContent = algorithmScore;
    }
}

// Reset màn chơi
function resetAlgorithmLevel(levelId) {
    fetch('/api/algorithm_levels')
        .then(response => response.json())
        .then(data => {
            const level = data.find(l => l.id === levelId);
            if (level) {
                algorithmEditor.setValue(level.initial_code || '# Viết code của bạn ở đây');
                document.getElementById('algorithm-result-container').style.display = 'none';
            }
        })
        .catch(error => {
            console.error('Lỗi khi reset màn chơi:', error);
        });
}

// Hiển thị kết quả đã được định nghĩa ở trên

// Hiển thị đánh giá chất lượng code - đã được định nghĩa ở trên

// Hiển thị/ẩn gợi ý
function toggleAlgorithmHint() {
    const hintContainer = document.getElementById('algorithm-hint-container');
    if (hintContainer.style.display === 'none' || hintContainer.style.display === '') {
        hintContainer.style.display = 'block';
    } else {
        hintContainer.style.display = 'none';
    }
}

// Các hàm đã được định nghĩa ở trên