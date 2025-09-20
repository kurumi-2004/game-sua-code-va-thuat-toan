// Khởi tạo biến và trạng thái trò chơi
let editor;
let currentLevel = 1;
let completedLevels = [];
let score = 0;
let originalCode = "";
let userProgress = {};

// Biến để ngăn chặn gian lận
let codeChangeCount = 0;
let lastCodeSnapshot = '';
let suspiciousActivity = false;
let lastChangeTime = Date.now();
let rapidChanges = 0;
let blockedKeys = ['v', 'c', 'x']; // Phím tắt copy, paste, cut

// Khởi tạo trò chơi khi trang đã tải xong
document.addEventListener('DOMContentLoaded', () => {
    // Khởi tạo editor với CodeMirror
    editor = CodeMirror.fromTextArea(document.getElementById('code-editor'), {
        mode: "python",
        theme: "dracula",
        lineNumbers: true,
        autoCloseBrackets: true,
        matchBrackets: true,
        indentUnit: 4,
        tabSize: 4,
        indentWithTabs: false,
        extraKeys: {
            "Tab": function(cm) {
                cm.replaceSelection("    ", "end");
            }
        }
    });

    // Tải tiến trình người chơi
    loadUserProgress();

    // Tải màn chơi đầu tiên
    loadLevel(currentLevel);

    // Thiết lập sự kiện cho các nút
    const submitBtn = document.getElementById('submit-btn');
    if (submitBtn) submitBtn.addEventListener('click', submitCode);
    
    const resetBtn = document.getElementById('reset-btn');
    if (resetBtn) resetBtn.addEventListener('click', resetCode);
    
    const hintBtn = document.getElementById('hint-btn');
    if (hintBtn) hintBtn.addEventListener('click', showHint);
    
    const nextBtn = document.getElementById('next-btn');
    if (nextBtn) nextBtn.addEventListener('click', nextLevel);
    
    const prevBtn = document.getElementById('prev-btn');
    if (prevBtn) prevBtn.addEventListener('click', prevLevel);

    // Tạo danh sách màn chơi
    createLevelList();
    
    // Thêm hiệu ứng animation
    addAnimations();
    
    // Xử lý chuyển đổi tab
    const tabButtons = document.querySelectorAll('.tab-btn');
    const gameSections = document.querySelectorAll('.game-section');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Loại bỏ active class từ tất cả các tab
            tabButtons.forEach(btn => btn.classList.remove('active'));
            // Thêm active class cho tab được click
            this.classList.add('active');
            
            // Ẩn tất cả các section
            gameSections.forEach(section => {
                section.classList.remove('active');
                section.style.display = 'none';
            });
            
            // Hiển thị section tương ứng
            const tabId = this.getAttribute('data-tab');
            const gameSection = document.getElementById(tabId + '-game');
            gameSection.classList.add('active');
            gameSection.style.display = 'block';
            
            // Khởi tạo game tương ứng
            if (tabId === 'algorithm') {
                if (typeof initAlgorithmGame === 'function') {
                    initAlgorithmGame();
                }
            } else if (tabId === 'code') {
                // Đảm bảo CodeMirror được refresh khi chuyển tab
                if (editor) {
                    setTimeout(() => editor.refresh(), 10);
                }
            }
        });
    });
    
    // Khởi tạo tab mặc định
    const activeTab = document.querySelector('.tab-btn.active');
    if (activeTab) {
        const tabId = activeTab.getAttribute('data-tab');
        const gameSection = document.getElementById(tabId + '-game');
        if (gameSection) {
            gameSection.style.display = 'block';
        }
    }
});

// Tải tiến trình người chơi
async function loadUserProgress() {
    try {
        const response = await fetch('/api/progress');
        userProgress = await response.json();
        updateLevelList();
    } catch (error) {
        console.error('Lỗi khi tải tiến trình:', error);
    }
}

// Lưu tiến trình người chơi
async function saveUserProgress(levelId) {
    try {
        await fetch('/api/progress', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ level_id: levelId })
        });
    } catch (error) {
        console.error('Lỗi khi lưu tiến trình:', error);
    }
}

// Thêm hiệu ứng animation
function addAnimations() {
    const elements = document.querySelectorAll('.game-container, .level-selection, .btn, .level-item');
    elements.forEach(el => {
        el.classList.add('animate__animated', 'animate__fadeIn');
    });
}

// Hàm kiểm tra gian lận
function checkForCheating(currentCode) {
    const currentTime = Date.now();
    
    // Kiểm tra thay đổi đột ngột trong code
    if (lastCodeSnapshot && lastCodeSnapshot.length > 0) {
        // Tính toán sự khác biệt giữa hai phiên bản code
        const diffLength = Math.abs(currentCode.length - lastCodeSnapshot.length);
        
        // Nếu có sự thay đổi lớn đột ngột (thêm hoặc xóa nhiều ký tự cùng lúc)
        if (diffLength > 50) {
            codeChangeCount++;
            suspiciousActivity = true;
            console.log("Phát hiện thay đổi đáng ngờ trong code");
        }
        
        // Kiểm tra tốc độ thay đổi code
        const timeDiff = currentTime - lastChangeTime;
        if (timeDiff < 100 && currentCode.length > lastCodeSnapshot.length + 10) {
            rapidChanges++;
            if (rapidChanges > 3) {
                suspiciousActivity = true;
                console.log("Phát hiện hoạt động đáng ngờ: Thay đổi code quá nhanh");
            }
        } else {
            // Reset nếu thay đổi bình thường
            if (timeDiff > 1000) {
                rapidChanges = Math.max(0, rapidChanges - 1);
            }
        }
    }
    
    // Lưu lại phiên bản code hiện tại để so sánh sau này
    lastCodeSnapshot = currentCode;
    lastChangeTime = currentTime;
    
    // Vô hiệu hóa các phím tắt phổ biến để paste code
    document.addEventListener('keydown', function(e) {
        if ((e.ctrlKey || e.metaKey) && blockedKeys.includes(e.key.toLowerCase())) {
            e.preventDefault();
            alert("Không được phép sử dụng phím tắt này!");
            suspiciousActivity = true;
            
            // Giảm điểm nếu phát hiện gian lận
            if (score > 0) {
                score -= 5;
                document.getElementById('score-value').textContent = score;
            }
        }
    });
    
    return suspiciousActivity;
}


// Tạo danh sách màn chơi
function createLevelList() {
    const levelList = document.getElementById('level-list');
    levelList.innerHTML = '';

    levels.forEach(level => {
        const levelItem = document.createElement('div');
        levelItem.className = 'level-item';
        levelItem.textContent = level.id;
        levelItem.dataset.level = level.id;
        
        // Đánh dấu màn chơi đã hoàn thành
        if (completedLevels.includes(level.id) || userProgress[level.id]) {
            levelItem.classList.add('completed');
            // Thêm tooltip cho màn chơi đã hoàn thành
            levelItem.title = `Màn ${level.id}: ${level.title} - Đã hoàn thành`;
        } else {
            levelItem.title = `Màn ${level.id}: ${level.title}`;
        }
        
        // Đánh dấu màn chơi hiện tại
        if (level.id === currentLevel) {
            levelItem.classList.add('current');
        }
        
        levelItem.addEventListener('click', () => {
            loadLevel(parseInt(level.id));
        });
        
        levelList.appendChild(levelItem);
    });
}

// Tải màn chơi
function loadLevel(levelId) {
    // Tìm màn chơi theo ID
    const level = levels.find(l => l.id === levelId);
    if (!level) return;
    
    // Cập nhật màn chơi hiện tại
    currentLevel = levelId;
    
    // Cập nhật giao diện
    document.getElementById('level-title').textContent = level.title;
    document.getElementById('level-description').textContent = level.description;
    document.getElementById('level-difficulty').textContent = `Độ khó: ${level.difficulty}`;
    
    // Cập nhật code
    originalCode = level.initialCode;
    editor.setValue(originalCode);
    
    // Cập nhật ngôn ngữ
    editor.setOption('mode', level.language);
    
    // Ẩn kết quả và gợi ý
    document.getElementById('result-container').style.display = 'none';
    document.getElementById('hint-container').style.display = 'none';
    
    // Cập nhật danh sách màn chơi
    updateLevelList();
    
    // Ẩn nút "Tiếp theo" nếu đang ở màn cuối
    const nextBtn = document.getElementById('next-btn');
    if (nextBtn) {
        nextBtn.disabled = (currentLevel === levels.length);
    }
    
    // Ẩn nút "Trước đó" nếu đang ở màn đầu
    const prevBtn = document.getElementById('prev-btn');
    if (prevBtn) {
        prevBtn.disabled = (currentLevel === 1);
    }
}

// Cập nhật danh sách màn chơi
function updateLevelList() {
    const levelItems = document.querySelectorAll('.level-item');
    levelItems.forEach(item => {
        const levelId = parseInt(item.dataset.level);
        
        // Xóa lớp hiện tại
        item.classList.remove('current');
        
        // Đánh dấu màn chơi hiện tại
        if (levelId === currentLevel) {
            item.classList.add('current');
        }
        
        // Đánh dấu màn chơi đã hoàn thành
        if (completedLevels.includes(levelId)) {
            item.classList.add('completed');
        } else {
            item.classList.remove('completed');
        }
    });
}

// Nộp code
function submitCode() {
    const level = levels.find(l => l.id === currentLevel);
    if (!level) return;
    
    const userCode = editor.getValue();
    const resultContainer = document.getElementById('result-container');
    const resultText = document.getElementById('result-text');
    const submitBtn = document.getElementById('submit-btn');
    
    // Kiểm tra hoạt động đáng ngờ
    checkForCheating(userCode);
    
    // Thêm hiệu ứng loading
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span class="loading-spinner"></span> Đang kiểm tra...';
    
    // Hiển thị container kết quả
    resultContainer.style.display = 'block';
    
    // Kiểm tra code
    try {
        // Gửi code lên server để kiểm tra
        checkCode(userCode, level)
            .then(result => {
                if (result.success) {
                    // Đánh dấu màn chơi đã hoàn thành
                    if (!completedLevels.includes(currentLevel)) {
                        // Nếu có dấu hiệu gian lận, giảm điểm
                        let pointsEarned = suspiciousActivity ? Math.floor(calculateScore(level.difficulty) / 2) : calculateScore(level.difficulty);
                        completedLevels.push(currentLevel);
                        score += pointsEarned;
                        document.getElementById('score-value').textContent = score;
                        
                        // Lưu tiến trình
                        saveUserProgress(currentLevel);
                        
                        // Hiển thị animation chúc mừng
                        showSuccessAnimation();
                        
                        if (suspiciousActivity) {
                            alert('Phát hiện hoạt động đáng ngờ! Điểm của bạn đã bị giảm.');
                            suspiciousActivity = false;
                        }
                    }
                    
                    // Cập nhật giao diện
                    resultContainer.className = 'result-container success';
                    resultText.textContent = 'Chúc mừng! Bạn đã giải quyết thành công bài toán này.';
                    
                    // Cập nhật danh sách màn chơi
                    updateLevelList();
                    
                    // Hiển thị nút "Tiếp theo" nếu không phải màn cuối
                    document.getElementById('next-btn').disabled = (currentLevel === levels.length);
                    
                    // Hiển thị đánh giá chất lượng code nếu có
                    if (result.code_quality) {
                        displayCodeQuality(result.code_quality);
                    }
                } else {
                    // Hiển thị lỗi
                    resultContainer.className = 'result-container error';
                    resultText.textContent = `Lỗi: ${result.error}`;
                }
            })
            .catch(error => {
                resultContainer.className = 'result-container error';
                resultText.textContent = `Lỗi: ${error.message}`;
            })
            .finally(() => {
                // Khôi phục nút submit
                submitBtn.disabled = false;
                submitBtn.innerHTML = 'Kiểm tra';
            });
    } catch (error) {
        resultContainer.className = 'result-container error';
        resultText.textContent = `Lỗi: ${error.message}`;
        
        // Khôi phục nút submit
        submitBtn.disabled = false;
        submitBtn.innerHTML = 'Kiểm tra';
    }
}

// Hiển thị đánh giá chất lượng code
function displayCodeQuality(quality) {
    const resultContainer = document.getElementById('result-container');
    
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

// Hiển thị animation chúc mừng
function showSuccessAnimation() {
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

// Kiểm tra code (giả lập gửi lên server)
function checkCode(userCode, level) {
    return new Promise((resolve, reject) => {
        // Giả lập độ trễ của server
        setTimeout(() => {
            try {
                // Kiểm tra code bằng cách so sánh với giải pháp
                // Trong thực tế, server sẽ chạy code và kiểm tra kết quả
                
                // Đối với màn chơi đơn giản, chỉ cần so sánh với giải pháp
                if (level.difficulty === 'Dễ' || level.difficulty === 'Trung bình') {
                    // Loại bỏ khoảng trắng và xuống dòng để so sánh
                    const normalizedUserCode = userCode.replace(/\s+/g, '');
                    const normalizedSolution = level.solution.replace(/\s+/g, '');
                    
                    if (normalizedUserCode === normalizedSolution) {
                        resolve({ success: true });
                    } else {
                        // Kiểm tra kết quả chạy code
                        checkOutput(userCode, level)
                            .then(result => resolve(result))
                            .catch(error => reject(error));
                    }
                } else {
                    // Đối với màn chơi khó, kiểm tra kết quả chạy code
                    checkOutput(userCode, level)
                        .then(result => resolve(result))
                        .catch(error => reject(error));
                }
            } catch (error) {
                reject(error);
            }
        }, 1000);
    });
}

// Kiểm tra kết quả chạy code (giả lập)
function checkOutput(userCode, level) {
    return new Promise((resolve, reject) => {
        // Giả lập chạy code và kiểm tra kết quả
        // Trong thực tế, server sẽ chạy code và trả về kết quả
        
        // Kiểm tra từng test case
        let allPassed = true;
        let error = '';
        
        // Giả lập kiểm tra test case
        // Trong thực tế, server sẽ chạy code với input và kiểm tra output
        
        // Đối với màn chơi đơn giản, chỉ cần kiểm tra xem code có chứa các phần quan trọng không
        if (level.id === 1) {
            // Màn 1: In "Hello, World!"
            if (!userCode.includes('print("Hello, World!")')) {
                allPassed = false;
                error = 'Code chưa in ra "Hello, World!" chính xác.';
            }
        } else if (level.id === 2) {
            // Màn 2: Tính tổng
            if (!userCode.includes('return a + b')) {
                allPassed = false;
                error = 'Hàm add_numbers chưa trả về tổng a + b.';
            }
        } else if (level.id === 3) {
            // Màn 3: Vòng lặp vô hạn
            if (!userCode.includes('i += 1') && !userCode.includes('i = i + 1')) {
                allPassed = false;
                error = 'Vòng lặp chưa được cập nhật biến đếm.';
            }
        } else {
            // Đối với các màn khác, giả định là đúng nếu code gần giống với giải pháp
            // Trong thực tế, server sẽ chạy code và kiểm tra kết quả
            
            // Loại bỏ khoảng trắng và xuống dòng để so sánh
            const normalizedUserCode = userCode.replace(/\s+/g, '');
            const normalizedSolution = level.solution.replace(/\s+/g, '');
            
            // Tính độ tương đồng giữa code của người dùng và giải pháp
            const similarity = calculateSimilarity(normalizedUserCode, normalizedSolution);
            
            // Nếu độ tương đồng > 80%, coi như đúng
            if (similarity < 0.8) {
                allPassed = false;
                error = 'Code chưa đạt yêu cầu. Hãy kiểm tra lại.';
            }
        }
        
        if (allPassed) {
            resolve({ success: true });
        } else {
            resolve({ success: false, error });
        }
    });
}

// Tính độ tương đồng giữa hai chuỗi (giả lập)
function calculateSimilarity(str1, str2) {
    // Trong thực tế, sẽ sử dụng thuật toán phức tạp hơn
    // Đây chỉ là giả lập đơn giản
    
    // Nếu hai chuỗi giống nhau hoàn toàn
    if (str1 === str2) return 1.0;
    
    // Nếu một trong hai chuỗi rỗng
    if (str1.length === 0 || str2.length === 0) return 0.0;
    
    // Tính số ký tự giống nhau
    let matches = 0;
    const minLength = Math.min(str1.length, str2.length);
    
    for (let i = 0; i < minLength; i++) {
        if (str1[i] === str2[i]) {
            matches++;
        }
    }
    
    // Tính độ tương đồng
    return matches / Math.max(str1.length, str2.length);
}

// Tính điểm dựa trên độ khó
function calculateScore(difficulty) {
    switch (difficulty) {
        case 'Dễ':
            return 10;
        case 'Trung bình':
            return 20;
        case 'Khó':
            return 30;
        case 'Rất khó':
            return 50;
        case 'Siêu khó':
            return 100;
        case 'Cực khó':
            return 80;
        default:
            return 10;
    }
}

// Reset code về ban đầu
function resetCode() {
    editor.setValue(originalCode);
}

// Hiển thị gợi ý
function showHint() {
    const level = levels.find(l => l.id === currentLevel);
    if (!level) return;
    
    const hintContainer = document.getElementById('hint-container');
    const hintText = document.getElementById('hint-text');
    
    hintText.textContent = level.hint;
    hintContainer.style.display = 'block';
}

// Chuyển đến màn tiếp theo
function nextLevel() {
    if (currentLevel < levels.length) {
        loadLevel(currentLevel + 1);
    }
}

// Quay lại màn trước
function prevLevel() {
    if (currentLevel > 1) {
        loadLevel(currentLevel - 1);
    }
}

// Lưu trạng thái trò chơi
function saveGameState() {
    const gameState = {
        currentLevel,
        completedLevels,
        score
    };
    
    localStorage.setItem('imGoodDeveloperGameState', JSON.stringify(gameState));
}

// Tải trạng thái trò chơi
function loadGameState() {
    const savedState = localStorage.getItem('imGoodDeveloperGameState');
    if (savedState) {
        const gameState = JSON.parse(savedState);
        
        currentLevel = gameState.currentLevel || 1;
        completedLevels = gameState.completedLevels || [];
        score = gameState.score || 0;
        
        // Cập nhật giao diện
        document.getElementById('score-value').textContent = score;
        
        // Tải màn chơi hiện tại
        loadLevel(currentLevel);
    }
}

// Lưu trạng thái trò chơi khi rời trang
window.addEventListener('beforeunload', saveGameState);