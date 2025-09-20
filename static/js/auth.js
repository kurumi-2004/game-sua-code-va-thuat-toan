// Xử lý đăng nhập/đăng ký
document.addEventListener('DOMContentLoaded', function() {
    // Các phần tử DOM
    const loginButton = document.getElementById('login-button');
    const registerButton = document.getElementById('register-button');
    const logoutButton = document.getElementById('logout-button');
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    const userInfo = document.getElementById('user-info');
    const usernameDisplay = document.getElementById('username-display');
    
    // Kiểm tra trạng thái đăng nhập
    function checkLoginStatus() {
        if (CodeMirror.userAuth.isLoggedIn()) {
            const user = CodeMirror.userAuth.getCurrentUser();
            loginButton.style.display = 'none';
            registerButton.style.display = 'none';
            logoutButton.style.display = 'block';
            userInfo.classList.add('active');
            usernameDisplay.textContent = user.username;
            
            // Cập nhật hiển thị màn chơi đã hoàn thành
            updateLevelDisplay();
        } else {
            loginButton.style.display = 'block';
            registerButton.style.display = 'block';
            logoutButton.style.display = 'none';
            userInfo.classList.remove('active');
        }
    }
    
    // Cập nhật hiển thị màn chơi
    function updateLevelDisplay() {
        // Cập nhật màn chơi sửa code
        if (typeof updateLevelList === 'function') {
            updateLevelList();
        }
        
        // Cập nhật màn chơi thuật toán
        if (typeof updateAlgorithmLevelList === 'function') {
            updateAlgorithmLevelList();
        }
    }
    
    // Hiển thị form đăng nhập
    loginButton.addEventListener('click', function() {
        loginForm.classList.toggle('active');
        registerForm.classList.remove('active');
    });
    
    // Hiển thị form đăng ký
    registerButton.addEventListener('click', function() {
        registerForm.classList.toggle('active');
        loginForm.classList.remove('active');
    });
    
    // Xử lý đăng nhập
    document.getElementById('login-submit').addEventListener('click', function() {
        const username = document.getElementById('login-username').value;
        const password = document.getElementById('login-password').value;
        
        if (!username || !password) {
            alert('Vui lòng nhập đầy đủ thông tin!');
            return;
        }
        
        const result = CodeMirror.userAuth.login(username, password);
        alert(result.message);
        
        if (result.success) {
            loginForm.classList.remove('active');
            checkLoginStatus();
        }
    });
    
    // Xử lý đăng ký
    document.getElementById('register-submit').addEventListener('click', function() {
        const username = document.getElementById('register-username').value;
        const password = document.getElementById('register-password').value;
        const confirmPassword = document.getElementById('register-confirm-password').value;
        
        if (!username || !password || !confirmPassword) {
            alert('Vui lòng nhập đầy đủ thông tin!');
            return;
        }
        
        if (password !== confirmPassword) {
            alert('Mật khẩu xác nhận không khớp!');
            return;
        }
        
        const result = CodeMirror.userAuth.register(username, password);
        alert(result.message);
        
        if (result.success) {
            registerForm.classList.remove('active');
            // Tự động đăng nhập sau khi đăng ký
            CodeMirror.userAuth.login(username, password);
            checkLoginStatus();
        }
    });
    
    // Xử lý đăng xuất
    logoutButton.addEventListener('click', function() {
        const result = CodeMirror.userAuth.logout();
        alert(result.message);
        checkLoginStatus();
    });
    
    // Kiểm tra trạng thái đăng nhập khi tải trang
    checkLoginStatus();
    
    // Đóng form khi click ra ngoài
    document.addEventListener('click', function(event) {
        if (!event.target.closest('.auth-form') && 
            !event.target.closest('#login-button') && 
            !event.target.closest('#register-button')) {
            loginForm.classList.remove('active');
            registerForm.classList.remove('active');
        }
    });
});