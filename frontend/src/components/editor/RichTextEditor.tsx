import React, { useState, useRef } from 'react';
import { 
  Bold, 
  Italic, 
  Underline, 
  Strikethrough, 
  AlignLeft, 
  AlignCenter, 
  AlignRight, 
  List, 
  ListOrdered,
  Quote,
  Code,
  Link,
  Image,
  Type,
  Palette
} from 'lucide-react';
import ErrorBoundary from '../ErrorBoundary';

interface RichTextEditorProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

const RichTextEditor: React.FC<RichTextEditorProps> = ({ value, onChange, placeholder }) => {
  const editorRef = useRef<HTMLDivElement>(null);
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [fontSize, setFontSize] = useState('16px');

  // Enhanced CSS to ensure proper text direction and cursor behavior
  React.useEffect(() => {
    const style = document.createElement('style');
    style.textContent = `
      .rich-text-editor [contenteditable="true"] {
        direction: ltr !important;
        text-align: left !important;
        unicode-bidi: embed !important;
        caret-color: #000000 !important;
        caret-shape: block !important;
        text-direction: ltr !important;
        writing-mode: horizontal-tb !important;
        text-orientation: mixed !important;
        text-combine-upright: none !important;
      }
      .rich-text-editor [contenteditable="true"] * {
        direction: ltr !important;
        text-align: left !important;
        unicode-bidi: embed !important;
        text-direction: ltr !important;
        writing-mode: horizontal-tb !important;
        text-orientation: mixed !important;
        text-combine-upright: none !important;
      }
      .rich-text-editor [contenteditable="true"] p,
      .rich-text-editor [contenteditable="true"] div,
      .rich-text-editor [contenteditable="true"] span,
      .rich-text-editor [contenteditable="true"] h1,
      .rich-text-editor [contenteditable="true"] h2,
      .rich-text-editor [contenteditable="true"] h3,
      .rich-text-editor [contenteditable="true"] h4,
      .rich-text-editor [contenteditable="true"] h5,
      .rich-text-editor [contenteditable="true"] h6,
      .rich-text-editor [contenteditable="true"] strong,
      .rich-text-editor [contenteditable="true"] em,
      .rich-text-editor [contenteditable="true"] u,
      .rich-text-editor [contenteditable="true"] s,
      .rich-text-editor [contenteditable="true"] code,
      .rich-text-editor [contenteditable="true"] pre,
      .rich-text-editor [contenteditable="true"] blockquote,
      .rich-text-editor [contenteditable="true"] li,
      .rich-text-editor [contenteditable="true"] a {
        direction: ltr !important;
        text-align: left !important;
        unicode-bidi: embed !important;
        text-direction: ltr !important;
        writing-mode: horizontal-tb !important;
        text-orientation: mixed !important;
        text-combine-upright: none !important;
      }
      .rich-text-editor [contenteditable="true"]:focus {
        outline: none !important;
        direction: ltr !important;
        text-align: left !important;
        unicode-bidi: embed !important;
        text-direction: ltr !important;
        writing-mode: horizontal-tb !important;
        text-orientation: mixed !important;
        text-combine-upright: none !important;
      }
      .rich-text-editor [contenteditable="true"]::selection {
        background-color: #007acc !important;
        color: white !important;
      }
      .rich-text-editor [contenteditable="true"]::-moz-selection {
        background-color: #007acc !important;
        color: white !important;
      }
      .rich-text-editor [contenteditable="true"]::placeholder {
        direction: ltr !important;
        text-align: left !important;
        unicode-bidi: embed !important;
      }
      
      /* Override any potential RTL from external sources */
      .rich-text-editor [contenteditable="true"] [dir="rtl"],
      .rich-text-editor [contenteditable="true"] .rtl,
      .rich-text-editor [contenteditable="true"] [class*="rtl"],
      .rich-text-editor [contenteditable="true"] [style*="direction: rtl"],
      .rich-text-editor [contenteditable="true"] [style*="text-align: right"] {
        direction: ltr !important;
        text-align: left !important;
        unicode-bidi: embed !important;
        text-direction: ltr !important;
        writing-mode: horizontal-tb !important;
        text-orientation: mixed !important;
        text-combine-upright: none !important;
      }
      
      /* Force LTR on all content within the editor */
      .rich-text-editor [contenteditable="true"] [class*="content"],
      .rich-text-editor [contenteditable="true"] [class*="Content"],
      .rich-text-editor [contenteditable="true"] [class*="text"],
      .rich-text-editor [contenteditable="true"] [class*="Text"],
      .rich-text-editor [contenteditable="true"] [class*="box"],
      .rich-text-editor [contenteditable="true"] [class*="Box"] {
        direction: ltr !important;
        text-align: left !important;
        unicode-bidi: embed !important;
        text-direction: ltr !important;
        writing-mode: horizontal-tb !important;
        text-orientation: mixed !important;
        text-combine-upright: none !important;
      }
    `;
    document.head.appendChild(style);

    return () => {
      document.head.removeChild(style);
    };
  }, []);

  const ensureLTRDirection = () => {
    if (editorRef.current) {
      editorRef.current.style.direction = 'ltr';
      editorRef.current.style.textAlign = 'left';
      editorRef.current.style.unicodeBidi = 'embed';
      editorRef.current.style.writingMode = 'horizontal-tb';
      editorRef.current.style.textOrientation = 'mixed';
      editorRef.current.style.textCombineUpright = 'none';
      
      // Set LTR attributes
      editorRef.current.setAttribute('dir', 'ltr');
      editorRef.current.setAttribute('data-text-direction', 'ltr');
      editorRef.current.setAttribute('data-caret-direction', 'ltr');
      
      // Ensure all child elements have LTR direction
      const allElements = editorRef.current.querySelectorAll('*');
      allElements.forEach(element => {
        if (element instanceof HTMLElement) {
          element.style.direction = 'ltr';
          element.style.textAlign = 'left';
          element.style.unicodeBidi = 'embed';
          element.style.writingMode = 'horizontal-tb';
          element.style.textOrientation = 'mixed';
          element.style.textCombineUpright = 'none';
          
          // Remove any RTL attributes and set LTR
          element.removeAttribute('dir');
          element.setAttribute('dir', 'ltr');
          
          // Override any inline styles that might cause RTL
          if (element.style.direction === 'rtl') {
            element.style.direction = 'ltr';
          }
          if (element.style.textAlign === 'right' || element.style.textAlign === 'center') {
            element.style.textAlign = 'left';
          }
        }
      });
    }
  };

  const handleContentChange = () => {
    try {
      if (editorRef.current) {
        const content = editorRef.current.innerHTML;
        onChange(content);
        ensureLTRDirection();
      }
    } catch (error) {
      console.error('Error in content change:', error);
      // If there's an error, try to reset the content
      if (editorRef.current) {
        editorRef.current.innerHTML = '';
        onChange('');
      }
    }
  };

  const execCommand = (command: string, value?: string) => {
    try {
      document.execCommand(command, false, value);
      editorRef.current?.focus();
      ensureLTRDirection();
    } catch (error) {
      console.error(`Error executing command ${command}:`, error);
    }
  };

  const insertText = (text: string) => {
    try {
      document.execCommand('insertText', false, text);
      editorRef.current?.focus();
      ensureLTRDirection();
    } catch (error) {
      console.error('Error inserting text:', error);
    }
  };

  const handleLinkInsert = () => {
    try {
      const url = prompt('Enter URL:');
      if (url) {
        document.execCommand('createLink', false, url);
        editorRef.current?.focus();
        ensureLTRDirection();
      }
    } catch (error) {
      console.error('Error inserting link:', error);
    }
  };

  const handleImageInsert = () => {
    try {
      const url = prompt('Enter image URL:');
      if (url) {
        const img = `<img src="${url}" alt="Image" style="max-width: 100%; height: auto;" />`;
        document.execCommand('insertHTML', false, img);
        editorRef.current?.focus();
        ensureLTRDirection();
      }
    } catch (error) {
      console.error('Error inserting image:', error);
    }
  };

  const handleColorChange = (color: string) => {
    try {
      document.execCommand('foreColor', false, color);
      setShowColorPicker(false);
      editorRef.current?.focus();
      ensureLTRDirection();
    } catch (error) {
      console.error('Error changing color:', error);
    }
  };

  const handleReset = () => {
    try {
      if (editorRef.current) {
        editorRef.current.innerHTML = '';
        onChange('');
        ensureLTRDirection();
      }
    } catch (error) {
      console.error('Error resetting editor:', error);
    }
  };

  const colors = [
    '#000000', '#FF0000', '#00FF00', '#0000FF', '#FFFF00', '#FF00FF', '#00FFFF',
    '#FFA500', '#800080', '#008000', '#FFC0CB', '#A52A2A', '#808080', '#FFFFFF'
  ];

  return (
    <ErrorBoundary onReset={handleReset}>
      <div className="rich-text-editor border border-gray-300 rounded-lg overflow-hidden">
        {/* Toolbar */}
        <div className="flex items-center space-x-1 p-2 bg-gray-50 border-b border-gray-300">
          {/* Text Formatting */}
          <button
            onClick={() => execCommand('bold')}
            className="p-2 hover:bg-gray-200 rounded transition-colors"
            title="Bold"
          >
            <Bold className="w-4 h-4" />
          </button>
          <button
            onClick={() => execCommand('italic')}
            className="p-2 hover:bg-gray-200 rounded transition-colors"
            title="Italic"
          >
            <Italic className="w-4 h-4" />
          </button>
          <button
            onClick={() => execCommand('underline')}
            className="p-2 hover:bg-gray-200 rounded transition-colors"
            title="Underline"
          >
            <Underline className="w-4 h-4" />
          </button>
          <button
            onClick={() => execCommand('strikeThrough')}
            className="p-2 hover:bg-gray-200 rounded transition-colors"
            title="Strikethrough"
          >
            <Strikethrough className="w-4 h-4" />
          </button>

          <div className="w-px h-6 bg-gray-300"></div>

          {/* Alignment */}
          <button
            onClick={() => execCommand('justifyLeft')}
            className="p-2 hover:bg-gray-200 rounded transition-colors"
            title="Align Left"
          >
            <AlignLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => execCommand('justifyCenter')}
            className="p-2 hover:bg-gray-200 rounded transition-colors"
            title="Align Center"
          >
            <AlignCenter className="w-4 h-4" />
          </button>
          <button
            onClick={() => execCommand('justifyRight')}
            className="p-2 hover:bg-gray-200 rounded transition-colors"
            title="Align Right"
          >
            <AlignRight className="w-4 h-4" />
          </button>

          <div className="w-px h-6 bg-gray-300"></div>

          {/* Font Size */}
          <select
            value={fontSize}
            onChange={(e) => {
              setFontSize(e.target.value);
              execCommand('fontSize', e.target.value);
            }}
            className="px-2 py-1 border border-gray-300 rounded text-sm"
          >
            <option value="12px">12px</option>
            <option value="14px">14px</option>
            <option value="16px">16px</option>
            <option value="18px">18px</option>
            <option value="20px">20px</option>
            <option value="24px">24px</option>
            <option value="28px">28px</option>
            <option value="32px">32px</option>
          </select>

          <div className="w-px h-6 bg-gray-300"></div>

          {/* Lists */}
          <button
            onClick={() => execCommand('insertUnorderedList')}
            className="p-2 hover:bg-gray-200 rounded transition-colors"
            title="Bullet List"
          >
            <List className="w-4 h-4" />
          </button>
          <button
            onClick={() => execCommand('insertOrderedList')}
            className="p-2 hover:bg-gray-200 rounded transition-colors"
            title="Numbered List"
          >
            <ListOrdered className="w-4 h-4" />
          </button>

          <div className="w-px h-6 bg-gray-300"></div>

          {/* Special Elements */}
          <button
            onClick={() => insertText('"')}
            className="p-2 hover:bg-gray-200 rounded transition-colors"
            title="Quote"
          >
            <Quote className="w-4 h-4" />
          </button>
          <button
            onClick={() => insertText('`')}
            className="p-2 hover:bg-gray-200 rounded transition-colors"
            title="Code"
          >
            <Code className="w-4 h-4" />
          </button>

          <div className="w-px h-6 bg-gray-300"></div>

          {/* Links and Images */}
          <button
            onClick={handleLinkInsert}
            className="p-2 hover:bg-gray-200 rounded transition-colors"
            title="Insert Link"
          >
            <Link className="w-4 h-4" />
          </button>
          <button
            onClick={handleImageInsert}
            className="p-2 hover:bg-gray-200 rounded transition-colors"
            title="Insert Image"
          >
            <Image className="w-4 h-4" />
          </button>

          <div className="w-px h-6 bg-gray-300"></div>

          {/* Color Picker */}
          <div className="relative">
            <button
              onClick={() => setShowColorPicker(!showColorPicker)}
              className="p-2 hover:bg-gray-200 rounded transition-colors"
              title="Text Color"
            >
              <Palette className="w-4 h-4" />
            </button>
            {showColorPicker && (
              <div className="absolute top-full left-0 mt-1 bg-white border border-gray-300 rounded-lg shadow-lg p-2 z-10">
                <div className="grid grid-cols-7 gap-1">
                  {colors.map(color => (
                    <button
                      key={color}
                      onClick={() => handleColorChange(color)}
                      className="w-6 h-6 rounded border border-gray-300 hover:scale-110 transition-transform"
                      style={{ backgroundColor: color }}
                      title={color}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Editor */}
        <div
          ref={editorRef}
          contentEditable
          className="min-h-[300px] p-4 focus:outline-none prose max-w-none relative"
          onInput={handleContentChange}
          onBlur={handleContentChange}
          onFocus={ensureLTRDirection}
          onKeyDown={(e) => {
            // Ensure LTR direction on key press
            if (editorRef.current) {
              editorRef.current.style.direction = 'ltr';
              editorRef.current.style.textAlign = 'left';
              editorRef.current.style.unicodeBidi = 'embed';
              editorRef.current.style.writingMode = 'horizontal-tb';
              editorRef.current.style.textOrientation = 'mixed';
              editorRef.current.style.textCombineUpright = 'none';
              
              // Set LTR attributes
              editorRef.current.setAttribute('dir', 'ltr');
              editorRef.current.setAttribute('data-text-direction', 'ltr');
              editorRef.current.setAttribute('data-caret-direction', 'ltr');
              
              // Ensure all child elements have LTR direction
              const allElements = editorRef.current.querySelectorAll('*');
              allElements.forEach(element => {
                if (element instanceof HTMLElement) {
                  element.style.direction = 'ltr';
                  element.style.textAlign = 'left';
                  element.style.unicodeBidi = 'embed';
                  element.style.writingMode = 'horizontal-tb';
                  element.style.textOrientation = 'mixed';
                  element.style.textCombineUpright = 'none';
                  
                  // Remove any RTL attributes and set LTR
                  element.removeAttribute('dir');
                  element.setAttribute('dir', 'ltr');
                  
                  // Override any inline styles that might cause RTL
                  if (element.style.direction === 'rtl') {
                    element.style.direction = 'ltr';
                  }
                  if (element.style.textAlign === 'right' || element.style.textAlign === 'center') {
                    element.style.textAlign = 'left';
                  }
                }
              });
            }
          }}
          onMouseDown={ensureLTRDirection}
          onPaste={(e) => {
            // Ensure LTR direction on paste
            setTimeout(ensureLTRDirection, 0);
          }}
          dangerouslySetInnerHTML={{ __html: value }}
          style={{ 
            fontSize, 
            direction: 'ltr', 
            textAlign: 'left',
            unicodeBidi: 'embed',
            writingMode: 'horizontal-tb',
            caretColor: '#000000',
            caretShape: 'block',
            textOrientation: 'mixed',
            textCombineUpright: 'none'
          }}
          dir="ltr"
          spellCheck="false"
          data-text-direction="ltr"
          data-caret-direction="ltr"
          data-ltr-enforced="true"
          data-rtl-override="false"
        />
        {!value && placeholder && (
          <div className="absolute top-4 left-4 text-gray-400 pointer-events-none">
            {placeholder}
          </div>
        )}
      </div>
    </ErrorBoundary>
  );
};

export default RichTextEditor;
