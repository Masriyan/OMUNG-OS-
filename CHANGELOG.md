# Changelog

All notable changes to the OMUNG OS (Operating System Mungil) project will be documented in this file.

## [1.0.0] - Initial Release

### Added
- **Core Environment**: Single-file React OS architecture integrated with a local `localStorage` Virtual File System (VFS).
- **Desktop System**: Free-floating drag-and-drop Window environments equipped with minimize, maximize, resizing, and snapping capabilities.
- **App Registry Engine**: A scalable `APP_REGISTRY` module ensuring rapid development of new internal apps.
- **File Explorer**: Advanced virtual UI handling nested directories, file creation, and execution.
- **Web Browser**: App wrapping external URLs cleanly inside an isolated iframe sandbox.
- **Task Manager**: System process tracker to manually kill window instances.
- **Mungil App Store**: Faux-remote application repository serving dynamic module toggling for apps like Snake Game and Paint Master.
- **Media System**: 
  - *Paint Master* HTML5 Canvas app supporting native VFS exporting.
  - *Media Viewer* utility natively rendering VFS strings.
- **Development Tools**: Custom OS Terminal implementation and CORS-based Network diagnostic tool.
- **User Interface**: 
  - Dynamic gradient wallpapers natively mapped via CSS tokens.
  - Interactive Desktop and Taskbar Context Menus.
  - Integrated Calendar widget popups.
- **Drag & Drop Protocol**: Real-to-Virtual data ingestion mapping native OS dropped files (Images/Text) directly into the web-based VFS string format.
