import React, { useRef, useCallback, useEffect } from 'react';

export default function Window({ win, isActive, onFocus, onClose, onMinimize, onMaximize, onMove, onResize, children }) {
  const dragRef = useRef({ dragging: false, startX: 0, startY: 0, origX: 0, origY: 0 });
  const resizeRef = useRef({ resizing: false, startX: 0, startY: 0, origW: 0, origH: 0 });

  // DRAG handling
  const onDragStart = useCallback((e) => {
    if (win.maximized) return;
    e.preventDefault();
    onFocus();
    dragRef.current = {
      dragging: true,
      startX: e.clientX,
      startY: e.clientY,
      origX: win.x,
      origY: win.y,
    };

    const onMouseMove = (ev) => {
      if (!dragRef.current.dragging) return;
      const dx = ev.clientX - dragRef.current.startX;
      const dy = ev.clientY - dragRef.current.startY;
      onMove(dragRef.current.origX + dx, dragRef.current.origY + dy);
    };

    const onMouseUp = () => {
      dragRef.current.dragging = false;
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseup', onMouseUp);
    };

    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseup', onMouseUp);
  }, [win.x, win.y, win.maximized, onMove, onFocus]);

  // RESIZE handling
  const onResizeStart = useCallback((e) => {
    if (win.maximized) return;
    e.preventDefault();
    e.stopPropagation();
    onFocus();
    resizeRef.current = {
      resizing: true,
      startX: e.clientX,
      startY: e.clientY,
      origW: win.width,
      origH: win.height,
    };

    const onMouseMove = (ev) => {
      if (!resizeRef.current.resizing) return;
      const dw = ev.clientX - resizeRef.current.startX;
      const dh = ev.clientY - resizeRef.current.startY;
      onResize(resizeRef.current.origW + dw, resizeRef.current.origH + dh);
    };

    const onMouseUp = () => {
      resizeRef.current.resizing = false;
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseup', onMouseUp);
    };

    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseup', onMouseUp);
  }, [win.width, win.height, win.maximized, onResize, onFocus]);

  if (win.minimized) return null;

  const style = win.maximized
    ? {
        left: 0,
        top: 0,
        width: '100%',
        height: `calc(100vh - 52px)`,
        zIndex: win.zIndex,
        borderRadius: 0,
      }
    : {
        left: win.x,
        top: win.y,
        width: win.width,
        height: win.height,
        zIndex: win.zIndex,
      };

  return (
    <div
      className={`window ${win.maximized ? 'maximized' : ''}`}
      style={{
        ...style,
        borderColor: isActive ? 'rgba(124,58,237,0.3)' : undefined,
      }}
      onMouseDown={onFocus}
    >
      <div className="window-titlebar" onMouseDown={onDragStart} onDoubleClick={onMaximize}>
        <span className="window-titlebar-icon">{win.icon}</span>
        <span className="window-titlebar-text">{win.title}</span>
        <div className="window-controls">
          <button className="window-btn window-btn-minimize" onClick={(e) => { e.stopPropagation(); onMinimize(); }} />
          <button className="window-btn window-btn-maximize" onClick={(e) => { e.stopPropagation(); onMaximize(); }} />
          <button className="window-btn window-btn-close" onClick={(e) => { e.stopPropagation(); onClose(); }} />
        </div>
      </div>
      <div className="window-content">
        {children}
      </div>
      {!win.maximized && (
        <div className="window-resize" onMouseDown={onResizeStart} />
      )}
    </div>
  );
}
