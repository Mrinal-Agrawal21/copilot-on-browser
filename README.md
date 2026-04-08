# Copilot on Browser (VS Code Replica)

A premium, full-stack VS Code replica built with React, Node.js, and Monaco Editor. This project features a fully functional recursive file system, live code editing, and a sleek, themeable UI.

## 🚀 Features

- **Monaco Editor Integration**: The same powerful editor that powers VS Code, with IntelliSense, syntax highlighting, and smooth scrolling.
- **Recursive File System**: Create, read, and manage nested files and folders in a real backend directory.
- **Real-time Synchronization**: Save your progress with `Ctrl + S`, synced directly to a Node.js backend.
- **VS Code Aesthetics**: 
  - Dynamic Activity Bar & Sidebar.
  - Theme Switcher (Dark/Light mode) with premium CSS transitions.
  - File-type icons (JavaScript, TypeScript, CSS, etc.).
- **Robust Backend**: Built with Express, Mongoose, and JWT-ready authentication architecture.

## 🛠️ Tech Stack

**Frontend:**
- React 19 + TypeScript
- Vite
- Tailwind CSS v4
- Monaco Editor (`@monaco-editor/react`)
- Lucide React (Icons)
- Axios

**Backend:**
- Node.js & Express
- MongoDB (Mongoose)
- JWT (Access & Refresh Tokens)
- FS/Promises (File System Management)

## 📦 Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Mrinal-Agrawal21/copilot-on-browser.git
   cd copilot-on-browser
   ```

2. **Setup Backend:**
   ```bash
   cd backend
   npm install
   ```
   - Create a `.env` file in the `backend` folder and add:
     ```env
     PORT = 3000
     MONGODB_URI = your_mongodb_uri
     CORS_ORIGIN = http://localhost:5173
     ACCESS_TOKEN_SECRET = your_secret
     REFRESH_TOKEN_SECRET = your_secret
     ```
   - Start the server:
     ```bash
     npm run dev
     ```

3. **Setup Frontend:**
   ```bash
   cd ../frontend
   npm install
   ```
   - Start the development server:
     ```bash
     npm run dev
     ```

## ⌨️ Practical Shortcuts

- **Ctrl + S**: Save the current file to the backend.
- **Theme Button**: Toggle between VS Code Dark and Light themes.
- **Explorer Icons**: Hover over folders to see options for creating nested files/folders.

## 📜 License

This project is licensed under the ISC License.
