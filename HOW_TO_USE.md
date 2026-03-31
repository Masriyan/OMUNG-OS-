# HOW TO USE OMUNG OS

Welcome to the documentation for running, building, and using OMUNG OS! Because OMUNG is designed specifically to be as light and portable as possible, using it is incredibly straightforward.

## 🚀 Running for Development

To make changes to OMUNG OS and test them locally:

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Masriyan/OMUNG-OS.git
   cd OMUNG-OS
   ```

2. **Install dependencies:**
   Make sure you have [Node.js](https://nodejs.org/) installed, then run:
   ```bash
   npm install
   ```

3. **Start the Dev Server:**
   ```bash
   npm run dev
   ```
   *This will boot up a local Vite server (usually on `http://localhost:5173`) with Hot Module Replacement (HMR) for rapid development.*

---

## 🏗️ Building for Production

Because OMUNG uses `vite-plugin-singlefile`, building the project collapses all of your code (React, JavaScript, and CSS) into a **single, standalone `dist/index.html` file**.

1. **Run the build script:**
   ```bash
   npm run build
   ```
2. **Retrieve the binary:**
   Once finished, look inside the generated `dist/` directory. You will find an `index.html` file. 

### Why a Single HTML File?
By compiling into a single file, OMUNG OS can be deployed instantly. You can host it simply by dragging and dropping `index.html` into Netlify, Vercel, or GitHub Pages.

Alternatively, you can just double-click `index.html` on your desktop—it will run natively offline without any server needed!

---

## 💻 Using the OS (End Users)

Once OMUNG OS boots, it functions the same way a desktop computer does:

### Navigating the Interface
- **Start Menu**: Click the Diamond (💎) icon in the bottom left to open the Start menu. Here you'll find all installed apps.
- **Context Menus**: Right-click anywhere on the desktop to generate new folders, text files, or quickly launch applications.
- **Taskbar Calendar**: Click the clock in the bottom right corner to pop out an interactive monthly calendar.

### Essential Features to Try
- **Drag-and-Drop Ingestion:** Drag *any* `.png`, `.jpg`, or `.txt` file from your actual host computer into the OMUNG browser window. Open `File Explorer` right after, and you will see the dropped file seamlessly converted to a Base64 system file that you can view using the `Media Viewer`.
- **Mungil Store:** Want more apps? Open the "Mungil Store". Click `GET` on Snake or Paint Master.
- **Markdown Text Editor:** Right-click the desktop -> `New Text File`. Start typing markdown (`# Title`, `**Bold**`). Click the `👁️ Preview` button inside the app to render the markup live.
- **System Monitoring:** Open the `Task Manager` while surfing the `Web Browser` app, and click `Kill` next to the browser process to forcefully terminate it!
