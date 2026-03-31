<div align="center">

![OMUNG OS Banner](Assets/BANNER.png)

<br/>

# OMUNG OS
### *Operating System Mungil*

**A tiny, blazing-fast micro operating system that runs anywhere — inside your browser.**

<br/>

[![License: MIT](https://img.shields.io/badge/License-MIT-00d4ff.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)
[![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-Build-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Single File](https://img.shields.io/badge/Deploy-Single%20HTML%20File-a78bfa?style=for-the-badge)](https://github.com/Masriyan/OMUNG-OS)
[![PRs Welcome](https://img.shields.io/badge/PRs-Welcome-brightgreen?style=for-the-badge)](https://github.com/Masriyan/OMUNG-OS/pulls)

<br/>

[🚀 Live Demo](#-quick-start) · [📖 How to Use](HOW_TO_USE.md) · [📋 Changelog](CHANGELOG.md) · [🐛 Report Bug](https://github.com/Masriyan/OMUNG-OS/issues) · [💡 Request Feature](https://github.com/Masriyan/OMUNG-OS/issues)

</div>

---

## 🧠 What is OMUNG OS?

**OMUNG** *(Operating System Mungil — "tiny operating system" in Indonesian)* is a fully-featured **web-based desktop environment** that lives entirely inside a single `.html` file.

No backend. No database. No installation. Just open it in your browser — and you have a complete operating system.

OMUNG is designed to be:

- **Tiny** — compiles into one self-contained HTML file
- **Portable** — runs on any platform with a modern browser
- **Fast** — pure client-side, zero server roundtrips
- **Feature-complete** — real apps, virtual filesystem, drag & drop, and more

> *"An entire desktop OS in a single HTML file."*

---

## 📸 Screenshots

<div align="center">
  <img src="Assets/1.png" width="48%">
  <img src="Assets/2.png" width="48%">
  <img src="Assets/3.png" width="48%">
  <img src="Assets/4.png" width="48%">
  <img src="Assets/5.png" width="48%">
  <img src="Assets/6.png" width="48%">
</div>

---

## ✨ Features

<table>
<tr>
<td width="50%">

### 🖥️ Core System
| Feature | Description |
|---|---|
| 📁 **Virtual File System** | Full local state mapping — create, read, write files |
| 📊 **Task Manager** | Real-time process monitor with kill-process support |
| 🖱️ **Window Manager** | Multi-window, draggable, resizable desktop environment |
| 🎨 **Desktop Customization** | Wallpapers, themes, and layout preferences |

</td>
<td width="50%">

### 🛍️ Built-in Apps
| App | Description |
|---|---|
| 🌍 **Web Browser** | Native mini browser via iframe with address bar |
| 📝 **Markdown Editor** | Rich text editor with live Markdown preview |
| 🎨 **Paint Master** | Canvas drawing app — saves to your VFS |
| 🧮 **Calculator** | Minimalist glassmorphic utility |
| 🐍 **Snake Game** | Classic arcade, fully ported into OMUNG |
| 🖼️ **Media Viewer** | Open audio, video, and image formats |

</td>
</tr>
</table>

### 🌟 Standout Capabilities

- **🛍️ Mungil Store** — An integrated app repository. Install or remove plugins live, without reloading.
- **☁️ Real-to-Virtual Drag & Drop** — Drag images or text files from your actual OS into the browser window. They instantly appear inside OMUNG's ecosystem.
- **⚡ Zero Dependencies at Runtime** — After build, the output is pure HTML/CSS/JS with no external CDN calls.

---

## 🛠️ Tech Stack

```
OMUNG OS
├── Framework     → React 18
├── Build Tool    → Vite + vite-plugin-singlefile
├── Styling       → Vanilla CSS + CSS Variables
├── Icons         → Emoji & Custom SVGs
└── Output        → Single .html file (self-contained)
```

| Technology | Role |
|---|---|
| **React 18** | UI component engine powering all apps and windowing |
| **Vite** | Lightning-fast dev server and production bundler |
| **vite-plugin-singlefile** | Inlines all assets into one portable `.html` |
| **Vanilla CSS** | Dynamic theming via CSS custom properties |

---

## 🚀 Quick Start

### Option 1: Use the Pre-built File

Download the latest `index.html` from [Releases](https://github.com/Masriyan/OMUNG-OS/releases) and open it in your browser. That's it.

### Option 2: Build from Source

```bash
# 1. Clone the repository
git clone https://github.com/Masriyan/OMUNG-OS.git
cd OMUNG-OS

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev

# 4. Build production single-file
npm run build
```

After building, the output `dist/index.html` is your complete, self-contained OS — host it anywhere.

### Option 3: Deploy in One Click

| Platform | Command / Method |
|---|---|
| **GitHub Pages** | Push to `gh-pages` branch or use Actions |
| **Vercel** | `vercel --prod` |
| **Netlify** | Drag & drop `dist/index.html` to dashboard |
| **Local** | Open `dist/index.html` directly in browser |

> 📖 For detailed instructions, see [HOW_TO_USE.md](HOW_TO_USE.md)

---

## 📁 Project Structure

```
OMUNG-OS/
├── 📁 Assets/          # Banner, screenshots, and media assets
├── 📁 src/             # Source code
│   ├── components/     # React UI components (windows, apps, taskbar)
│   ├── apps/           # Built-in application modules
│   ├── store/          # Mungil Store plugin registry
│   └── styles/         # CSS theme and variable definitions
├── 📄 index.html       # App entry point
├── 📄 package.json     # Project metadata and scripts
├── 📄 vite.config.js   # Vite build configuration
├── 📄 HOW_TO_USE.md    # Detailed usage guide
└── 📄 CHANGELOG.md     # Version history
```

---

## 🤝 Contributing

Contributions are what make open source great. All contributions are welcome!

### How to Contribute

```bash
# 1. Fork the repository on GitHub

# 2. Clone your fork
git clone https://github.com/YOUR_USERNAME/OMUNG-OS.git

# 3. Create a feature branch
git checkout -b feature/your-amazing-feature

# 4. Make your changes & commit
git commit -m "feat: add your amazing feature"

# 5. Push to your branch
git push origin feature/your-amazing-feature

# 6. Open a Pull Request on GitHub
```

### Contribution Ideas

- 🆕 Build a new built-in app (e.g., calendar, notes, terminal emulator)
- 🐛 Fix a bug from the [issues page](https://github.com/Masriyan/OMUNG-OS/issues)
- 🌏 Add localization / i18n support
- 🎨 Design a new theme or wallpaper pack
- 📖 Improve documentation

Please check the [issues page](https://github.com/Masriyan/OMUNG-OS/issues) before starting new work.

---

## 🗺️ Roadmap

- [ ] **Terminal Emulator** — A bash-like shell inside OMUNG
- [ ] **Multi-user Profiles** — Persistent localStorage-based user sessions
- [ ] **Plugin SDK** — Public API for community-built apps
- [ ] **PWA Support** — Install OMUNG as a Progressive Web App
- [ ] **Theme Marketplace** — Community-submitted themes in Mungil Store
- [ ] **Filesystem Persistence** — Optional IndexedDB-backed VFS

---

## 📜 License

Distributed under the **MIT License**. See [`LICENSE`](LICENSE) for more information.

You are free to use, modify, and distribute OMUNG OS — commercially or otherwise — as long as the original license notice is retained.

---

## 👤 Author

**Masriyan**

- GitHub: [@Masriyan](https://github.com/Masriyan)
- Repository: [OMUNG-OS](https://github.com/Masriyan/OMUNG-OS)

---

<div align="center">

**If OMUNG OS made you smile, consider giving it a ⭐ on GitHub!**

*Built with ❤️ in Indonesia — "Mungil tapi bertenaga."*
*(Tiny but powerful.)*

</div>
