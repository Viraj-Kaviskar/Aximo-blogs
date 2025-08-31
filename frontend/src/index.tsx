import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';

// Optimized function to ensure LTR direction
const ensureLTRDirection = () => {
  // Set document direction once
  if (document.documentElement) {
    document.documentElement.style.direction = 'ltr';
    document.documentElement.style.textAlign = 'left';
    document.documentElement.setAttribute('dir', 'ltr');
  }
  
  // Set body direction once
  if (document.body) {
    document.body.style.direction = 'ltr';
    document.body.style.textAlign = 'left';
    document.body.setAttribute('dir', 'ltr');
  }
};

// Function to fix content boxes and editors
const fixContentBoxes = () => {
  // Fix content boxes, editors, and prose elements
  const contentSelectors = [
    '[class*="content"]',
    '[class*="Content"]', 
    '[class*="editor"]',
    '[class*="Editor"]',
    '[class*="prose"]',
    '[class*="Prose"]',
    '[class*="text"]',
    '[class*="Text"]',
    '[contenteditable="true"]',
    '.ql-editor',
    '.ProseMirror',
    '.editor-content',
    '.content-box',
    '.text-content',
    '.prose',
    '.blog-content',
    '.post-content',
    '.article-content'
  ];
  
  contentSelectors.forEach(selector => {
    const elements = document.querySelectorAll(selector);
    elements.forEach(element => {
      if (element instanceof HTMLElement) {
        element.style.direction = 'ltr';
        element.style.textAlign = 'left';
        element.style.unicodeBidi = 'embed';
        element.style.writingMode = 'horizontal-tb';
        element.setAttribute('dir', 'ltr');
        
        // Fix all child elements
        const children = element.querySelectorAll('*');
        children.forEach(child => {
          if (child instanceof HTMLElement) {
            child.style.direction = 'ltr';
            child.style.textAlign = 'left';
            child.style.unicodeBidi = 'embed';
            child.style.writingMode = 'horizontal-tb';
            child.setAttribute('dir', 'ltr');
          }
        });
      }
    });
  });
};

// Apply LTR direction on page load
document.addEventListener('DOMContentLoaded', () => {
  ensureLTRDirection();
  fixContentBoxes();
});

// Apply LTR direction on window load
window.addEventListener('load', () => {
  ensureLTRDirection();
  fixContentBoxes();
});

// MutationObserver to catch dynamically added content
const observer = new MutationObserver((mutations) => {
  let shouldFixContent = false;
  
  mutations.forEach((mutation) => {
    if (mutation.type === 'childList') {
      mutation.addedNodes.forEach((node) => {
        if (node instanceof HTMLElement) {
          // Check if added node or its children contain content boxes
          const hasContentBox = node.querySelector('[class*="content"], [class*="Content"], [class*="prose"], [class*="Prose"], [contenteditable="true"]');
          if (hasContentBox || node.matches('[class*="content"], [class*="Content"], [class*="prose"], [class*="Prose"], [contenteditable="true"]')) {
            shouldFixContent = true;
          }
        }
      });
    }
  });
  
  if (shouldFixContent) {
    // Use setTimeout to avoid excessive calls
    setTimeout(fixContentBoxes, 100);
  }
});

// Start observing when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  observer.observe(document.body, {
    childList: true,
    subtree: true,
    attributes: false, // Don't watch attributes to avoid performance issues
  });
});

// Apply LTR direction when React components mount
const originalCreateRoot = ReactDOM.createRoot;
ReactDOM.createRoot = function(container) {
  const root = originalCreateRoot.call(this, container);
  const originalRender = root.render;
  
  root.render = function(element) {
    setTimeout(() => {
      ensureLTRDirection();
      fixContentBoxes();
    }, 100);
    return originalRender.call(this, element);
  };
  
  return root;
};

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);


