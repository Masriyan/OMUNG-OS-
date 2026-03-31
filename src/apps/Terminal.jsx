import React, { useState, useRef, useEffect, useCallback } from 'react';
import { resolvePath, createItem, deleteItem, buildPathString, loadFS } from '../store/fileSystem.js';

export default function Terminal({ fs, updateFS }) {
  const [lines, setLines] = useState([
    { type: 'output', text: 'OMUNG OS v1.0.0 — Terminal' },
    { type: 'output', text: 'Type "help" for available commands.\n' },
  ]);
  const [input, setInput] = useState('');
  const [cwd, setCwd] = useState('/');
  const [history, setHistory] = useState([]);
  const [histIdx, setHistIdx] = useState(-1);
  const outputRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [lines]);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const addLine = (type, text) => setLines((prev) => [...prev, { type, text }]);

  const executeCommand = useCallback((cmdStr) => {
    const trimmed = cmdStr.trim();
    if (!trimmed) return;

    addLine('cmd', `${cwd} $ ${trimmed}`);
    setHistory((prev) => [...prev, trimmed]);
    setHistIdx(-1);

    const parts = trimmed.split(/\s+/);
    const cmd = parts[0].toLowerCase();
    const args = parts.slice(1);
    const currentFs = loadFS();

    switch (cmd) {
      case 'help':
        addLine('output', `Available commands:
  ls          - List directory contents
  cd <dir>    - Change directory
  pwd         - Print working directory
  cat <file>  - Display file contents
  mkdir <name>- Create directory
  touch <name>- Create empty file
  rm <name>   - Delete file or folder
  echo <text> - Print text
  clear       - Clear terminal
  date        - Show current date/time
  whoami      - Show current user
  uname       - Show system info
  neofetch    - System overview
  help        - Show this help`);
        break;

      case 'ls': {
        const node = resolvePath(currentFs, cwd);
        if (node?.children) {
          const listing = node.children
            .map((c) => `${c.type === 'folder' ? '📁' : '📄'} ${c.name}`)
            .join('\n');
          addLine('output', listing || '(empty directory)');
        }
        break;
      }

      case 'cd': {
        if (!args[0] || args[0] === '/') {
          setCwd('/');
        } else if (args[0] === '..') {
          const cwdParts = cwd.split('/').filter(Boolean);
          cwdParts.pop();
          setCwd(cwdParts.length === 0 ? '/' : '/' + cwdParts.join('/'));
        } else {
          const newPath = cwd === '/' ? `/${args[0]}` : `${cwd}/${args[0]}`;
          const node = resolvePath(currentFs, newPath);
          if (node && node.type === 'folder') {
            setCwd(newPath);
          } else {
            addLine('error', `cd: ${args[0]}: No such directory`);
          }
        }
        break;
      }

      case 'pwd':
        addLine('output', cwd);
        break;

      case 'cat': {
        if (!args[0]) { addLine('error', 'cat: missing file operand'); break; }
        const filePath = cwd === '/' ? `/${args[0]}` : `${cwd}/${args[0]}`;
        const file = resolvePath(currentFs, filePath);
        if (file && file.type === 'file') {
          addLine('output', file.content || '(empty file)');
        } else {
          addLine('error', `cat: ${args[0]}: No such file`);
        }
        break;
      }

      case 'mkdir': {
        if (!args[0]) { addLine('error', 'mkdir: missing operand'); break; }
        const fsCopy = JSON.parse(JSON.stringify(currentFs));
        if (createItem(fsCopy, cwd, args[0], 'folder')) {
          updateFS(fsCopy);
          addLine('success', `Created directory: ${args[0]}`);
        } else {
          addLine('error', `mkdir: cannot create '${args[0]}': Already exists or invalid path`);
        }
        break;
      }

      case 'touch': {
        if (!args[0]) { addLine('error', 'touch: missing operand'); break; }
        const fsCopy = JSON.parse(JSON.stringify(currentFs));
        if (createItem(fsCopy, cwd, args[0], 'file', '')) {
          updateFS(fsCopy);
          addLine('success', `Created file: ${args[0]}`);
        } else {
          addLine('error', `touch: cannot create '${args[0]}': Already exists or invalid path`);
        }
        break;
      }

      case 'rm': {
        if (!args[0]) { addLine('error', 'rm: missing operand'); break; }
        const fsCopy = JSON.parse(JSON.stringify(currentFs));
        if (deleteItem(fsCopy, cwd, args[0])) {
          updateFS(fsCopy);
          addLine('success', `Removed: ${args[0]}`);
        } else {
          addLine('error', `rm: cannot remove '${args[0]}': No such file or directory`);
        }
        break;
      }

      case 'echo':
        addLine('output', args.join(' '));
        break;

      case 'clear':
        setLines([]);
        break;

      case 'date':
        addLine('output', new Date().toString());
        break;

      case 'whoami':
        addLine('output', 'omung-user');
        break;

      case 'uname':
        addLine('output', 'OMUNG OS v1.0.0 (Web/Browser) mungil-kernel-1.0');
        break;

      case 'neofetch':
        addLine('output', `
   ╔═══════════════╗     omung-user@omung
   ║   O M U N G   ║     ─────────────────
   ║  ┌─────────┐  ║     OS: OMUNG v1.0.0 (Mungil)
   ║  │  💎     │  ║     Kernel: mungil-web-1.0
   ║  │  micro  │  ║     Shell: omung-terminal
   ║  │  tiny   │  ║     Resolution: ${window.innerWidth}x${window.innerHeight}
   ║  │   OS    │  ║     Platform: ${navigator.platform}
   ║  └─────────┘  ║     Memory: Web Sandbox
   ╚═══════════════╝     Uptime: ${Math.floor(performance.now()/1000)}s
`);
        break;

      default:
        addLine('error', `${cmd}: command not found. Type "help" for available commands.`);
    }
  }, [cwd, fs, updateFS]);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      executeCommand(input);
      setInput('');
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length > 0) {
        const idx = histIdx === -1 ? history.length - 1 : Math.max(0, histIdx - 1);
        setHistIdx(idx);
        setInput(history[idx]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (histIdx >= 0) {
        const idx = histIdx + 1;
        if (idx >= history.length) {
          setHistIdx(-1);
          setInput('');
        } else {
          setHistIdx(idx);
          setInput(history[idx]);
        }
      }
    }
  };

  return (
    <div className="terminal" onClick={() => inputRef.current?.focus()}>
      <div className="terminal-output" ref={outputRef}>
        {lines.map((line, i) => (
          <div key={i} className={`terminal-line ${line.type}`}>
            {line.text}
          </div>
        ))}
      </div>
      <div className="terminal-input-line">
        <span className="terminal-prompt">{cwd} $</span>
        <input
          ref={inputRef}
          className="terminal-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          spellCheck={false}
          autoComplete="off"
        />
      </div>
    </div>
  );
}
