import React, { useState, useCallback } from 'react';
import { resolvePath, createItem, deleteItem, buildPathString } from '../store/fileSystem.js';

export default function FileExplorer({ fs, updateFS, openWindow }) {
  const [pathParts, setPathParts] = useState([]);
  const [selected, setSelected] = useState(null);
  const [showNewDialog, setShowNewDialog] = useState(null); // 'file' | 'folder' | null
  const [newName, setNewName] = useState('');

  const currentPath = buildPathString(pathParts);
  const currentNode = resolvePath(fs, currentPath);
  const items = currentNode?.children || [];

  const navigateTo = useCallback((name) => {
    const target = items.find((i) => i.name === name);
    if (target?.type === 'folder') {
      setPathParts((prev) => [...prev, name]);
      setSelected(null);
    } else if (target?.type === 'file') {
      openWindow('editor', {
        title: `${name} — Editor`,
        filePath: currentPath === '/' ? `/${name}` : `${currentPath}/${name}`,
      });
    }
  }, [items, pathParts, currentPath, openWindow]);

  const goUp = () => {
    setPathParts((prev) => prev.slice(0, -1));
    setSelected(null);
  };

  const handleCreate = () => {
    if (!newName.trim()) return;
    const name = showNewDialog === 'file' && !newName.includes('.') ? newName + '.txt' : newName;
    const fsCopy = JSON.parse(JSON.stringify(fs));
    createItem(fsCopy, currentPath, name, showNewDialog, showNewDialog === 'file' ? '' : undefined);
    updateFS(fsCopy);
    setShowNewDialog(null);
    setNewName('');
  };

  const handleDelete = () => {
    if (!selected) return;
    const fsCopy = JSON.parse(JSON.stringify(fs));
    deleteItem(fsCopy, currentPath, selected);
    updateFS(fsCopy);
    setSelected(null);
  };

  const formatSize = (bytes) => {
    if (bytes === undefined) return '—';
    if (bytes < 1024) return `${bytes} B`;
    return `${(bytes / 1024).toFixed(1)} KB`;
  };

  return (
    <div className="file-explorer">
      <div className="file-explorer-toolbar">
        <button className="file-explorer-btn" onClick={goUp} disabled={pathParts.length === 0}>
          ⬆️ Up
        </button>
        <div className="file-explorer-path">{currentPath}</div>
        <button className="file-explorer-btn" onClick={() => { setShowNewDialog('folder'); setNewName(''); }}>
          📁+
        </button>
        <button className="file-explorer-btn" onClick={() => { setShowNewDialog('file'); setNewName(''); }}>
          📄+
        </button>
        {selected && (
          <button className="file-explorer-btn" onClick={handleDelete} style={{ borderColor: 'rgba(239,68,68,0.3)' }}>
            🗑️
          </button>
        )}
      </div>

      <div className="file-explorer-list">
        {items.length === 0 && (
          <div style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)', fontSize: '13px' }}>
            This folder is empty
          </div>
        )}
        {items
          .sort((a, b) => (a.type === b.type ? a.name.localeCompare(b.name) : a.type === 'folder' ? -1 : 1))
          .map((item) => (
            <div
              key={item.name}
              className={`file-item ${selected === item.name ? 'selected' : ''}`}
              onClick={() => setSelected(item.name)}
              onDoubleClick={() => navigateTo(item.name)}
            >
              <span className="file-item-icon">{item.type === 'folder' ? '📁' : '📄'}</span>
              <div className="file-item-info">
                <div className="file-item-name">{item.name}</div>
                <div className="file-item-meta">
                  {item.type === 'folder'
                    ? `${item.children?.length || 0} items`
                    : formatSize(item.size)}
                </div>
              </div>
            </div>
          ))}
      </div>

      {showNewDialog && (
        <div className="dialog-overlay" onClick={() => setShowNewDialog(null)}>
          <div className="dialog-box" onClick={(e) => e.stopPropagation()}>
            <div className="dialog-title">
              New {showNewDialog === 'folder' ? 'Folder' : 'File'}
            </div>
            <input
              className="dialog-input"
              placeholder={showNewDialog === 'folder' ? 'Folder name...' : 'File name...'}
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleCreate()}
              autoFocus
            />
            <div className="dialog-actions">
              <button className="dialog-btn" onClick={() => setShowNewDialog(null)}>Cancel</button>
              <button className="dialog-btn dialog-btn-primary" onClick={handleCreate}>Create</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
