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
    document.getElementById('algorithm-submit-btn').addEventListener('click', submitAlgorithmCode);
    document.getElementById('algorithm-hint-btn').addEventListener('click', toggleAlgorithmHint);
    document.getElementById('algorithm-next-btn').addEventListener('click', () => {
        loadAlgorithmLevel(currentAlgorithmLevel + 1);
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
    // Kiểm tra màn chơi hợp lệ
    if (levelId < 1 || levelId > algorithmLevels.length) {
        return;
    }
    
    currentAlgorithmLevel = levelId;
    const level = algorithmLevels.find(l => l.id === levelId);
    
    // Cập nhật giao diện
    document.getElementById('algorithm-level-title').textContent = `Màn ${level.id}: ${level.title}`;
    document.getElementById('algorithm-level-description').textContent = level.description;
    document.getElementById('algorithm-level-category').textContent = `Phân loại: ${level.category}`;
    document.getElementById('algorithm-level-difficulty').textContent = `Độ khó: ${level.difficulty}`;
    
    // Cập nhật code
    algorithmEditor.setValue(level.initial_code);
    
    // Ẩn kết quả và gợi ý
    document.getElementById('algorithm-result-container').style.display = 'none';
    document.getElementById('algorithm-hint-container').style.display = 'none';
    document.getElementById('algorithm-hint-text').textContent = level.hint;
    
    // Cập nhật danh sách màn chơi
    updateAlgorithmLevelList();
    
    // Ẩn nút "Tiếp theo" nếu là màn cuối
    document.getElementById('algorithm-next-btn').disabled = (currentAlgorithmLevel === algorithmLevels.length);
    
    // Thêm class algorithm-mode cho body để áp dụng style riêng
    document.body.classList.add('algorithm-mode');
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
    const submitBtn = document.getElementById('algorithm-submit-btn');
    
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
            algorithmScore += calculateAlgorithmScore(algorithmLevels[currentAlgorithmLevel-1].difficulty);
            document.getElementById('algorithm-score-value').textContent = algorithmScore;
            updateAlgorithmLevelList();
            
            // Hiển thị animation chúc mừng
            showAlgorithmSuccessAnimation();
            
            // Lưu tiến trình
            saveAlgorithmUserProgress(currentAlgorithmLevel);
        }
        
        // Hiển thị đánh giá chất lượng code nếu có
        if (data.code_quality) {
            displayAlgorithmCodeQuality(data.code_quality);
        }
    })
    .catch(error => {
        console.error('Error:', error);
        
        // Hiển thị lỗi
        const resultContainer = document.getElementById('algorithm-result-container');
        const resultText = document.getElementById('algorithm-result-text');
        
        resultContainer.style.display = 'block';
        resultContainer.className = 'result-container error';
        resultText.textContent = `Lỗi: ${error.message}`;
    })
    .finally(() => {
        // Khôi phục nút submit
        submitBtn.disabled = false;
        submitBtn.innerHTML = 'Kiểm tra';
    });
}

// Hiển thị kết quả
function displayAlgorithmResult(result) {
    const resultContainer = document.getElementById('algorithm-result-container');
    const resultText = document.getElementById('algorithm-result-text');
    
    resultContainer.style.display = 'block';
    
    if (result.success) {
        resultContainer.className = 'result-container success';
        resultText.textContent = 'Chúc mừng! Bạn đã giải quyết bài toán thành công.';
        
        // Hiển thị nút "Tiếp theo" nếu không phải màn cuối
        document.getElementById('algorithm-next-btn').disabled = (currentAlgorithmLevel === algorithmLevels.length);
    } else {
        resultContainer.className = 'result-container error';
        resultText.textContent = `Lỗi: ${result.error}`;
        
        if (result.test_case) {
            resultText.textContent += `\nTest case thất bại: ${JSON.stringify(result.test_case)}`;
        }
        
        if (result.expected) {
            resultText.textContent += `\nKết quả mong đợi: ${result.expected}`;
        }
        
        if (result.actual) {
            resultText.textContent += `\nKết quả thực tế: ${result.actual}`;
        }
    }
}

// Hiển thị đánh giá chất lượng code
function displayAlgorithmCodeQuality(quality) {
    const resultContainer = document.getElementById('algorithm-result-container');
    
    // Thêm phần đánh giá chất lượng code
    const qualityDiv = document.createElement('div');
    qualityDiv.className = 'code-quality';
    qualityDiv.innerHTML = `
        <h4>Đánh giá chất lượng code: ${quality.score}/10</h4>
        <ul>
            ${quality.suggestions.map(suggestion => `<li>${suggestion}</li>`).join('')}
        </ul>
    `;
    
    resultContainer.appendChild(qualityDiv);
}

// Hiển thị/ẩn gợi ý
function toggleAlgorithmHint() {
    const hintContainer = document.getElementById('algorithm-hint-container');
    if (hintContainer.style.display === 'none' || hintContainer.style.display === '') {
        hintContainer.style.display = 'block';
    } else {
        hintContainer.style.display = 'none';
    }
}

// Tính điểm dựa trên độ khó
function calculateAlgorithmScore(difficulty) {
    switch (difficulty) {
        case 'Dễ': return 5;
        case 'Trung bình': return 10;
        case 'Khó': return 15;
        case 'Rất khó': return 20;
        default: return 10;
    }
}

// Hiển thị animation chúc mừng
function showAlgorithmSuccessAnimation() {
    // Tạo hiệu ứng confetti
    const confettiContainer = document.createElement('div');
    confettiContainer.className = 'confetti-container';
    document.body.appendChild(confettiContainer);
    
    // Tạo các phần tử confetti
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.animationDuration = (Math.random() * 3 + 2) + 's';
        confetti.style.backgroundColor = `hsl(${Math.random() * 360}, 100%, 50%)`;
        confettiContainer.appendChild(confetti);
    }
    
    // Xóa hiệu ứng sau 3 giây
    setTimeout(() => {
        confettiContainer.remove();
    }, 3000);
}

// Thêm hiệu ứng animation
function addAlgorithmAnimations() {
    // Thêm hiệu ứng cho các phần tử
    const elements = document.querySelectorAll('.algorithm-container, .algorithm-level-info, .algorithm-controls');
    elements.forEach((element, index) => {
        element.style.animation = `fadeIn 0.5s ease ${index * 0.1}s both`;
    });
}

// Tải tiến trình người chơi
function loadAlgorithmUserProgress() {
    if (window.userProgress) {
        // Chuyển đổi từ userProgress sang completedAlgorithmLevels
        Object.keys(window.userProgress).forEach(key => {
            if (key.startsWith('algorithm_')) {
                const levelId = parseInt(key.replace('algorithm_', ''));
                if (!completedAlgorithmLevels.includes(levelId)) {
                    completedAlgorithmLevels.push(levelId);
                }
            }
        });
        
        // Cập nhật điểm số
        algorithmScore = completedAlgorithmLevels.reduce((total, levelId) => {
            const level = algorithmLevels.find(l => l.id === levelId);
            return total + calculateAlgorithmScore(level.difficulty);
        }, 0);
        
        document.getElementById('algorithm-score-value').textContent = algorithmScore;
        
        // Cập nhật danh sách màn chơi
        updateAlgorithmLevelList();
    }
}

// Lưu tiến trình người chơi
function saveAlgorithmUserProgress(levelId) {
    if (window.saveUserProgress) {
        window.saveUserProgress('algorithm_' + levelId, {
            completed: true,
            timestamp: new Date().toISOString()
        });
    }
}