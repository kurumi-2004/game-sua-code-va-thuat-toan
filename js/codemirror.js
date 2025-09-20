// CodeMirror, copyright (c) by Marijn Haverbeke and others
// Distributed under an MIT license: https://codemirror.net/LICENSE

// Phiên bản nâng cao của CodeMirror cho trò chơi "Sửa Code và Thuật Toán"
// Hỗ trợ hiển thị danh sách màn chơi thuật toán và tích hợp với hệ thống đăng nhập

(function(global, factory) {
  typeof exports === 'object' && typeof module !== 'undefined' ? module.exports = factory() :
  typeof define === 'function' && define.amd ? define(factory) :
  (global = global || self, global.CodeMirror = factory());
}(this, function() {
  'use strict';

  // Simple CodeMirror implementation
  function CodeMirror(place, options) {
    // Create editor elements
    this.wrapper = document.createElement("div");
    this.wrapper.className = "CodeMirror";
    
    // Create textarea for code input
    this.textarea = place.tagName === "TEXTAREA" ? place : document.createElement("textarea");
    if (place.tagName !== "TEXTAREA") {
      this.textarea.value = place.value || "";
      place.parentNode.replaceChild(this.textarea, place);
    }
    
    // Apply options
    this.options = options || {};
    
    // Set up editor
    this.textarea.className = "CodeMirror-textarea";
    this.textarea.setAttribute("autocapitalize", "off");
    this.textarea.setAttribute("autocomplete", "off");
    this.textarea.setAttribute("spellcheck", "false");
    
    // Apply syntax highlighting with Prism.js
    if (this.options.mode) {
      this.setMode(this.options.mode);
    }
    
    // Apply line numbers
    if (this.options.lineNumbers) {
      this.textarea.classList.add("with-line-numbers");
    }
    
    // Apply theme
    if (this.options.theme) {
      this.textarea.classList.add("cm-" + this.options.theme);
    }
    
    // Set up events
    this.setupEvents();
    
    return this;
  }

  // Static methods
  CodeMirror.fromTextArea = function(textarea, options) {
    return new CodeMirror(textarea, options);
  };

  // Prototype methods
  CodeMirror.prototype = {
    // Get editor value
    getValue: function() {
      return this.textarea.value;
    },
    
    // Set editor value
    setValue: function(value) {
      this.textarea.value = value;
      this.highlight();
      return this;
    },
    
    // Lưu trạng thái người dùng theo IP
    saveUserStateByIP: function(levelId, code, completed) {
      const userIP = this.getUserIP();
      let userStates = JSON.parse(localStorage.getItem('userStatesByIP')) || {};
      
      if (!userStates[userIP]) {
        userStates[userIP] = {
          completedLevels: [],
          savedCode: {}
        };
      }
      
      userStates[userIP].savedCode[levelId] = code;
      
      if (completed && !userStates[userIP].completedLevels.includes(levelId)) {
        userStates[userIP].completedLevels.push(levelId);
      }
      
      localStorage.setItem('userStatesByIP', JSON.stringify(userStates));
      return this;
    },
    
    // Lấy trạng thái người dùng theo IP
    getUserStateByIP: function(levelId) {
      const userIP = this.getUserIP();
      const userStates = JSON.parse(localStorage.getItem('userStatesByIP')) || {};
      
      if (!userStates[userIP]) {
        return { code: '', completed: false };
      }
      
      return {
        code: userStates[userIP].savedCode[levelId] || '',
        completed: userStates[userIP].completedLevels.includes(levelId)
      };
    },
    
    // Lấy IP người dùng (giả lập)
    getUserIP: function() {
      // Trong môi trường thực tế, IP sẽ được lấy từ server
      // Ở đây chúng ta sẽ sử dụng một giá trị ngẫu nhiên được lưu trong localStorage
      let userIP = localStorage.getItem('simulatedUserIP');
      if (!userIP) {
        userIP = 'user_' + Math.random().toString(36).substring(2, 15);
        localStorage.setItem('simulatedUserIP', userIP);
      }
      return userIP;
    },
    
    // Set editor option
    setOption: function(option, value) {
      this.options[option] = value;
      
      if (option === "mode") {
        this.setMode(value);
      } else if (option === "theme") {
        this.textarea.className = this.textarea.className.replace(/cm-\S+/g, "");
        this.textarea.classList.add("cm-" + value);
      } else if (option === "lineNumbers") {
        if (value) {
          this.textarea.classList.add("with-line-numbers");
        } else {
          this.textarea.classList.remove("with-line-numbers");
        }
      }
      
      return this;
    },
    
    // Set editor mode (language)
    setMode: function(mode) {
      this.textarea.setAttribute("data-language", mode);
      this.highlight();
      return this;
    },
    
    // Apply syntax highlighting
    highlight: function() {
      // In a real implementation, this would apply syntax highlighting
      // For this simplified version, we'll rely on Prism.js to do this
      if (window.Prism) {
        Prism.highlightElement(this.textarea);
      }
      return this;
    },
    
    // Set up events
    setupEvents: function() {
      var self = this;
      
      // Handle tab key
      this.textarea.addEventListener("keydown", function(e) {
        if (e.key === "Tab") {
          e.preventDefault();
          
          // Insert tab at cursor position
          var start = this.selectionStart;
          var end = this.selectionEnd;
          
          // Set textarea value to: text before caret + tab + text after caret
          this.value = this.value.substring(0, start) + "    " + this.value.substring(end);
          
          // Move caret to position after inserted tab
          this.selectionStart = this.selectionEnd = start + 4;
        }
      });
      
      // Apply syntax highlighting on input
      this.textarea.addEventListener("input", function() {
        self.highlight();
      });
      
      return this;
    }
  };

  // Thêm các phương thức hỗ trợ đăng nhập/đăng ký
  CodeMirror.userAuth = {
    // Đăng ký người dùng mới
    register: function(username, password) {
      let users = JSON.parse(localStorage.getItem('gameUsers')) || {};
      
      // Kiểm tra xem username đã tồn tại chưa
      if (users[username]) {
        return { success: false, message: 'Tên đăng nhập đã tồn tại!' };
      }
      
      // Lưu thông tin người dùng mới
      users[username] = {
        password: this.hashPassword(password),
        completedLevels: [],
        savedCode: {},
        registeredDate: new Date().toISOString()
      };
      
      localStorage.setItem('gameUsers', JSON.stringify(users));
      return { success: true, message: 'Đăng ký thành công!' };
    },
    
    // Đăng nhập
    login: function(username, password) {
      let users = JSON.parse(localStorage.getItem('gameUsers')) || {};
      
      // Kiểm tra xem username có tồn tại không
      if (!users[username]) {
        return { success: false, message: 'Tên đăng nhập không tồn tại!' };
      }
      
      // Kiểm tra mật khẩu
      if (users[username].password !== this.hashPassword(password)) {
        return { success: false, message: 'Mật khẩu không đúng!' };
      }
      
      // Lưu thông tin đăng nhập
      localStorage.setItem('currentUser', username);
      return { success: true, message: 'Đăng nhập thành công!' };
    },
    
    // Đăng xuất
    logout: function() {
      localStorage.removeItem('currentUser');
      return { success: true, message: 'Đăng xuất thành công!' };
    },
    
    // Kiểm tra đăng nhập
    isLoggedIn: function() {
      return localStorage.getItem('currentUser') !== null;
    },
    
    // Lấy thông tin người dùng hiện tại
    getCurrentUser: function() {
      const username = localStorage.getItem('currentUser');
      if (!username) return null;
      
      const users = JSON.parse(localStorage.getItem('gameUsers')) || {};
      if (!users[username]) return null;
      
      return {
        username: username,
        completedLevels: users[username].completedLevels,
        registeredDate: users[username].registeredDate
      };
    },
    
    // Lưu tiến trình người dùng
    saveUserProgress: function(levelId, code, completed) {
      const username = localStorage.getItem('currentUser');
      if (!username) return false;
      
      let users = JSON.parse(localStorage.getItem('gameUsers')) || {};
      if (!users[username]) return false;
      
      // Lưu code
      if (!users[username].savedCode) {
        users[username].savedCode = {};
      }
      users[username].savedCode[levelId] = code;
      
      // Cập nhật màn chơi đã hoàn thành
      if (completed && !users[username].completedLevels.includes(levelId)) {
        users[username].completedLevels.push(levelId);
      }
      
      localStorage.setItem('gameUsers', JSON.stringify(users));
      return true;
    },
    
    // Lấy tiến trình người dùng
    getUserProgress: function(levelId) {
      const username = localStorage.getItem('currentUser');
      if (!username) return { code: '', completed: false };
      
      const users = JSON.parse(localStorage.getItem('gameUsers')) || {};
      if (!users[username]) return { code: '', completed: false };
      
      return {
        code: users[username].savedCode && users[username].savedCode[levelId] ? users[username].savedCode[levelId] : '',
        completed: users[username].completedLevels.includes(levelId)
      };
    },
    
    // Mã hóa mật khẩu đơn giản (trong thực tế nên sử dụng phương pháp mạnh hơn)
    hashPassword: function(password) {
      // Đây chỉ là mô phỏng, trong thực tế nên sử dụng bcrypt hoặc các thuật toán mã hóa mạnh hơn
      let hash = 0;
      for (let i = 0; i < password.length; i++) {
        const char = password.charCodeAt(i);
        hash = ((hash << 5) - hash) + char;
        hash = hash & hash; // Convert to 32bit integer
      }
      return hash.toString();
    }
  };
  
  // Hiển thị danh sách màn chơi thuật toán
  CodeMirror.displayAlgorithmLevels = function(container, levels) {
    if (!container) return;
    
    // Xóa nội dung hiện tại
    container.innerHTML = '';
    
    // Tạo tiêu đề
    const title = document.createElement('h3');
    title.textContent = 'Danh sách màn chơi thuật toán';
    title.className = 'algorithm-levels-title';
    container.appendChild(title);
    
    // Tạo danh sách
    const levelList = document.createElement('ul');
    levelList.className = 'algorithm-levels-list';
    
    // Thêm các màn chơi vào danh sách
    levels.forEach(level => {
      const levelItem = document.createElement('li');
      levelItem.className = 'algorithm-level-item';
      
      // Kiểm tra xem người dùng đã hoàn thành màn chơi này chưa
      const userProgress = CodeMirror.userAuth.isLoggedIn() 
        ? CodeMirror.userAuth.getUserProgress(level.id)
        : { completed: false };
      
      if (userProgress.completed) {
        levelItem.classList.add('completed');
      }
      
      // Tạo nút chọn màn chơi
      const levelButton = document.createElement('button');
      levelButton.textContent = level.title;
      levelButton.className = 'algorithm-level-button';
      levelButton.dataset.levelId = level.id;
      
      // Thêm sự kiện click
      levelButton.addEventListener('click', function() {
        // Gọi hàm tải màn chơi thuật toán
        if (typeof loadAlgorithmLevel === 'function') {
          loadAlgorithmLevel(level.id);
        }
      });
      
      levelItem.appendChild(levelButton);
      levelList.appendChild(levelItem);
    });
    
    container.appendChild(levelList);
  };

  return CodeMirror;
}));