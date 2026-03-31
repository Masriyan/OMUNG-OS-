import React, { useState, useEffect } from 'react';
import { resolvePath, writeFile, loadFS } from '../store/fileSystem.js';

export default function TextEditor({ fs, updateFS, filePath }) {
  const [content, setContent] = useState('');
  const [saved, setSaved] = useState(true);
  const [fileName, setFileName] = useState('Untitled');

  useEffect(() => {
    if (filePath) {
      const currentFs = loadFS();
      const file = resolvePath(currentFs, filePath);
      if (file && file.type === 'file') {
        setContent(file.content || '');
        setFileName(file.name);
      }
    }
  }, [filePath]);

  const handleSave = () => {
    if (filePath) {
      const fsCopy = JSON.parse(JSON.stringify(fs));
      writeFile(fsCopy, filePath, content);
      updateFS(fsCopy);
      setSaved(true);
    }
  };

  const handleChange = (e) => {
    setContent(e.target.value);
    setSaved(false);
  };

  return (
    <div className="text-editor">
      <div className="text-editor-toolbar">
        <span style={{ fontSize: '13px', color: 'var(--text-secondary)', flex: 1 }}>
          {fileName} {!saved && <span style={{ color: 'var(--warning)' }}>●</span>}
        </span>
        {filePath && (
          <button className="file-explorer-btn" onClick={handleSave}>
            💾 Save
          </button>
        )}
        <button
          className="file-explorer-btn"
          onClick={() => {
            const blob = new Blob([content], { type: 'text/plain' });
            const a = document.createElement('a');
            a.href = URL.createObjectURL(blob);
            a.download = fileName;
            a.click();
          }}
        >
          ⬇️ Export
        </button>
      </div>
      <textarea
        className="text-editor-area"
        value={content}
        onChange={handleChange}
        placeholder="Start typing..."
        spellCheck={false}
      />
    </div>
  );
}
