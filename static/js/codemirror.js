// CodeMirror, copyright (c) by Marijn Haverbeke and others
// Distributed under an MIT license: https://codemirror.net/LICENSE

// This is a simplified version of CodeMirror for the "Im Good Developer" game
// In a real application, you would include the full CodeMirror library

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

  return CodeMirror;
}));