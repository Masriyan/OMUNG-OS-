// OMUNG Virtual File System — localStorage-backed persistent filesystem

const FS_KEY = 'omung_fs';

const DEFAULT_FS = {
  name: '/',
  type: 'folder',
  children: [
    {
      name: 'Home',
      type: 'folder',
      children: [
        {
          name: 'Documents',
          type: 'folder',
          children: [
            {
              name: 'welcome.txt',
              type: 'file',
              content: 'Welcome to OMUNG OS!\n\nOMUNG (Operating System Mungil) is a micro tiny operating system.\nYou can create files, browse folders, use the terminal, and more.\n\nEnjoy exploring!',
              size: 156,
              createdAt: Date.now(),
              modifiedAt: Date.now(),
            },
            {
              name: 'readme.md',
              type: 'file',
              content: '# OMUNG OS\n\n## Features\n- File Explorer with virtual filesystem\n- Terminal with shell commands\n- Text Editor\n- Network Tool\n- Settings & Customization\n\n## Deployment\nJust copy the single HTML file anywhere and open it!',
              size: 220,
              createdAt: Date.now(),
              modifiedAt: Date.now(),
            },
          ],
        },
        {
          name: 'Pictures',
          type: 'folder',
          children: [],
        },
        {
          name: 'Downloads',
          type: 'folder',
          children: [],
        },
      ],
    },
    {
      name: 'System',
      type: 'folder',
      children: [
        {
          name: 'version.txt',
          type: 'file',
          content: 'OMUNG OS v1.0.0\nBuild: 2026.03.31\nCodename: Mungil',
          size: 52,
          createdAt: Date.now(),
          modifiedAt: Date.now(),
        },
      ],
    },
  ],
};

export function loadFS() {
  try {
    const stored = localStorage.getItem(FS_KEY);
    if (stored) return JSON.parse(stored);
  } catch (e) {
    console.error('Failed to load filesystem:', e);
  }
  return JSON.parse(JSON.stringify(DEFAULT_FS));
}

export function saveFS(fs) {
  try {
    localStorage.setItem(FS_KEY, JSON.stringify(fs));
  } catch (e) {
    console.error('Failed to save filesystem:', e);
  }
}

export function resolvePath(fs, pathStr) {
  if (pathStr === '/') return fs;
  const parts = pathStr.split('/').filter(Boolean);
  let current = fs;
  for (const part of parts) {
    if (part === '..') {
      return null; // simplified - no parent tracking at this level
    }
    if (!current.children) return null;
    const found = current.children.find((c) => c.name === part);
    if (!found) return null;
    current = found;
  }
  return current;
}

export function getParentAndName(fs, pathStr) {
  const parts = pathStr.split('/').filter(Boolean);
  if (parts.length === 0) return { parent: null, name: '' };
  const name = parts.pop();
  const parentPath = '/' + parts.join('/');
  const parent = resolvePath(fs, parentPath);
  return { parent, name };
}

export function createItem(fs, parentPath, name, type, content = '') {
  const parent = resolvePath(fs, parentPath);
  if (!parent || parent.type !== 'folder') return false;
  if (parent.children.find((c) => c.name === name)) return false;
  const newItem =
    type === 'folder'
      ? { name, type: 'folder', children: [] }
      : {
          name,
          type: 'file',
          content,
          size: content.length,
          createdAt: Date.now(),
          modifiedAt: Date.now(),
        };
  parent.children.push(newItem);
  saveFS(fs);
  return true;
}

export function deleteItem(fs, parentPath, name) {
  const parent = resolvePath(fs, parentPath);
  if (!parent || parent.type !== 'folder') return false;
  const idx = parent.children.findIndex((c) => c.name === name);
  if (idx === -1) return false;
  parent.children.splice(idx, 1);
  saveFS(fs);
  return true;
}

export function renameItem(fs, parentPath, oldName, newName) {
  const parent = resolvePath(fs, parentPath);
  if (!parent || parent.type !== 'folder') return false;
  if (parent.children.find((c) => c.name === newName)) return false;
  const item = parent.children.find((c) => c.name === oldName);
  if (!item) return false;
  item.name = newName;
  saveFS(fs);
  return true;
}

export function writeFile(fs, path, content) {
  const file = resolvePath(fs, path);
  if (!file || file.type !== 'file') return false;
  file.content = content;
  file.size = content.length;
  file.modifiedAt = Date.now();
  saveFS(fs);
  return true;
}

export function buildPathString(pathParts) {
  if (pathParts.length === 0) return '/';
  return '/' + pathParts.join('/');
}
