# Synctax

A collaborative, real-time code editor where users can seamlessly code together. It provides a platform for multiple users to enter a room, share a unique room ID, and collaborate on code simultaneously.

This repository is the **frontend**. It needs the Synctax **backend** (the `server` project, which lives in its own repository) running to work.

## 🔮 Features

- 💻 **Real-time Collaboration**: Edit code together across multiple files instantly.
- 📁 **File Management**: Create, open, edit, save, delete, and organize files and folders.
- 💾 **Download Code**: Option to download the entire codebase as a zip file.
- 🚀 **Room System**: Unique room generation with room IDs for secure collaboration.
- 🌍 **Language Support**: Comprehensive support for various programming languages.
- 🌈 **Syntax Highlighting**: Auto-language detection and highlighting.
- 🚀 **Code Execution**: Execute code directly within the environment (supported languages).
- ⏱️ **Instant Sync**: Updates are synchronized across all connected users in real-time.
- 📣 **Notifications**: Alerts for user join/leave events.
- 👥 **User Presence**: See who is online and currently editing.
- 💬 **Group Chat**: Real-time chat functionality for team communication.
- 🎨 **Customization**: Multiple themes, font sizes, and font families.
- 🤖 **AI Copilot**: AI-powered assistant to generate and insert code.
- ✏️ **Collaborative Drawing**: Whiteboard feature for sketching ideas.

## 💻 Tech Stack

- **Frontend**: React, TypeScript, Vite, Tailwind CSS
- **Backend**: Node.js, Express.js, Socket.io
- **Tools**: Git

## ⚙️ Installation

### Prerequisites
- Node.js
- The Synctax backend running locally (see its README); by default the frontend expects it on `http://localhost:3000`.

### Steps

1. **Set environment variables.** Create a `.env` file in this folder:
   ```env
   VITE_BACKEND_URL=http://localhost:3000
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the dev server**
   ```bash
   npm run dev
   ```

4. Open `http://localhost:5173` in your browser.

## 📜 Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the Vite dev server on port 5173 |
| `npm run build` | Typecheck and build for production into `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run ESLint |
