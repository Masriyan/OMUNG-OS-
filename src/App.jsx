import React, { useState, useEffect, useCallback } from 'react';
import { loadFS, saveFS } from './store/fileSystem.js';
import BootScreen from './components/BootScreen.jsx';
import Desktop from './components/Desktop.jsx';
import Taskbar from './components/Taskbar.jsx';
import StartMenu from './components/StartMenu.jsx';
import Window from './components/Window.jsx';
import ContextMenu from './components/ContextMenu.jsx';
import FileExplorer from './apps/FileExplorer.jsx';
import Terminal from './apps/Terminal.jsx';
import TextEditor from './apps/TextEditor.jsx';
import NetworkTool from './apps/NetworkTool.jsx';
import SettingsApp from './apps/SettingsApp.jsx';
import AboutApp from './apps/AboutApp.jsx';

const APP_REGISTRY = {
  explorer: { title: 'File Explorer', icon: '📁', component: FileExplorer, defaultW: 650, defaultH: 440 },
  terminal: { title: 'Terminal', icon: '⌨️', component: Terminal, defaultW: 620, defaultH: 400 },
  editor: { title: 'Text Editor', icon: '📝', component: TextEditor, defaultW: 560, defaultH: 420 },
  network: { title: 'Network Tool', icon: '🌐', component: NetworkTool, defaultW: 580, defaultH: 420 },
  settings: { title: 'Settings', icon: '⚙️', component: SettingsApp, defaultW: 480, defaultH: 400 },
  about: { title: 'About OMUNG', icon: '💎', component: AboutApp, defaultW: 400, defaultH: 340 },
};

let windowIdCounter = 0;

export default function App() {
  const [booted, setBooted] = useState(false);
  const [fs, setFs] = useState(() => loadFS());
  const [windows, setWindows] = useState([]);
  const [activeWindowId, setActiveWindowId] = useState(null);
  const [nextZ, setNextZ] = useState(100);
  const [startMenuOpen, setStartMenuOpen] = useState(false);
  const [contextMenu, setContextMenu] = useState(null);
  const [wallpaper, setWallpaper] = useState(() => localStorage.getItem('omung_wallpaper') || 'default');

  // Persist FS changes
  const updateFS = useCallback((newFs) => {
    const copy = JSON.parse(JSON.stringify(newFs));
    setFs(copy);
    saveFS(copy);
  }, []);

  // Open a new window
  const openWindow = useCallback((appId, extraProps = {}) => {
    const reg = APP_REGISTRY[appId];
    if (!reg) return;
    const id = `win_${++windowIdCounter}`;
    const offset = (windowIdCounter % 8) * 30;
    const newWin = {
      id,
      appId,
      title: extraProps.title || reg.title,
      icon: reg.icon,
      x: 80 + offset,
      y: 40 + offset,
      width: reg.defaultW,
      height: reg.defaultH,
      minimized: false,
      maximized: false,
      zIndex: nextZ,
      extraProps,
    };
    setNextZ((z) => z + 1);
    setWindows((prev) => [...prev, newWin]);
    setActiveWindowId(id);
    setStartMenuOpen(false);
  }, [nextZ]);

  // Close window
  const closeWindow = useCallback((id) => {
    setWindows((prev) => prev.filter((w) => w.id !== id));
    setActiveWindowId((prev) => (prev === id ? null : prev));
  }, []);

  // Focus window
  const focusWindow = useCallback((id) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, zIndex: nextZ, minimized: false } : w))
    );
    setNextZ((z) => z + 1);
    setActiveWindowId(id);
  }, [nextZ]);

  // Minimize window
  const minimizeWindow = useCallback((id) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, minimized: true } : w))
    );
    setActiveWindowId((prev) => (prev === id ? null : prev));
  }, []);

  // Maximize/restore window
  const maximizeWindow = useCallback((id) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, maximized: !w.maximized } : w))
    );
  }, []);

  // Move window
  const moveWindow = useCallback((id, x, y) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, x, y } : w))
    );
  }, []);

  // Resize window
  const resizeWindow = useCallback((id, width, height) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, width: Math.max(320, width), height: Math.max(220, height) } : w))
    );
  }, []);

  // Context menu
  const handleDesktopContext = useCallback((e) => {
    e.preventDefault();
    setContextMenu({
      x: e.clientX,
      y: e.clientY,
      items: [
        { label: '📁 New Folder', action: () => openWindow('explorer') },
        { label: '📝 New Text File', action: () => openWindow('editor') },
        { divider: true },
        { label: '⌨️ Open Terminal', action: () => openWindow('terminal') },
        { label: '🌐 Network Tool', action: () => openWindow('network') },
        { divider: true },
        { label: '⚙️ Settings', action: () => openWindow('settings') },
        { label: '💎 About OMUNG', action: () => openWindow('about') },
      ],
    });
  }, [openWindow]);

  // Close context menu on click
  useEffect(() => {
    const closeOnClick = (e) => {
      if (!e.target.closest('.start-menu') && !e.target.closest('.taskbar-start')) {
        setStartMenuOpen(false);
      }
      setContextMenu(null);
    };
    window.addEventListener('click', closeOnClick);
    return () => window.removeEventListener('click', closeOnClick);
  }, []);

  // Wallpaper styles
  const wallpapers = {
    default: 'linear-gradient(135deg, #0f0c29, #302b63, #24243e)',
    ocean: 'linear-gradient(135deg, #0c3547, #1a6b7a, #2d8f9f)',
    sunset: 'linear-gradient(135deg, #1a0a2e, #5c2d91, #b74f6f)',
    forest: 'linear-gradient(135deg, #0a1f0a, #1a4a1a, #2d6b2d)',
    ember: 'linear-gradient(135deg, #1f0a0a, #6b1a1a, #b73a2d)',
    aurora: 'linear-gradient(135deg, #0a1a2e, #1a4a6b, #2dd4bf, #7c3aed)',
  };

  const desktopStyle = {
    background: wallpapers[wallpaper] || wallpapers.default,
    backgroundSize: '400% 400%',
    animation: 'desktopGradient 30s ease infinite',
  };

  if (!booted) {
    return <BootScreen onDone={() => setBooted(true)} />;
  }

  return (
    <>
      <Desktop
        style={desktopStyle}
        onContextMenu={handleDesktopContext}
        onOpenApp={openWindow}
      />

      {windows.map((win) => {
        const reg = APP_REGISTRY[win.appId];
        const AppComponent = reg.component;
        return (
          <Window
            key={win.id}
            win={win}
            isActive={activeWindowId === win.id}
            onFocus={() => focusWindow(win.id)}
            onClose={() => closeWindow(win.id)}
            onMinimize={() => minimizeWindow(win.id)}
            onMaximize={() => maximizeWindow(win.id)}
            onMove={(x, y) => moveWindow(win.id, x, y)}
            onResize={(w, h) => resizeWindow(win.id, w, h)}
          >
            <AppComponent
              fs={fs}
              updateFS={updateFS}
              openWindow={openWindow}
              wallpaper={wallpaper}
              setWallpaper={(w) => { setWallpaper(w); localStorage.setItem('omung_wallpaper', w); }}
              {...win.extraProps}
            />
          </Window>
        );
      })}

      <Taskbar
        windows={windows}
        activeWindowId={activeWindowId}
        startMenuOpen={startMenuOpen}
        onToggleStart={() => setStartMenuOpen((v) => !v)}
        onClickApp={focusWindow}
      />

      {startMenuOpen && (
        <StartMenu
          apps={APP_REGISTRY}
          onOpenApp={(id) => { openWindow(id); setStartMenuOpen(false); }}
        />
      )}

      {contextMenu && (
        <ContextMenu x={contextMenu.x} y={contextMenu.y} items={contextMenu.items} />
      )}
    </>
  );
}
