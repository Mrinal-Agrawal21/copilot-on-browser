# ⚡ Copilot on Browser: A VS Code Replica

![VS Code Replica Banner](https://img.shields.io/badge/VS_Code-Replica-blue?style=for-the-badge&logo=visual-studio-code)
![React](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Tailwind](https://img.shields.io/badge/Tailwind_CSS_v4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Monaco](https://img.shields.io/badge/Monaco_Editor-FFD700?style=for-the-badge&logo=javascript&logoColor=black)

**Copilot on Browser** is a state-of-the-art, full-stack IDE simulation built to mimic the look, feel, and functionality of Visual Studio Code. From recursive file management to real-time code persistence, this project brings the desktop editing experience to your browser.

---

## ✨ Premium Features

### 🛠️ The Editor Experience
- **Monaco Engine Power**: Leveraging the same engine that powers VS Code for professional-grade IntelliSense, multiple cursors, and syntax highlighting.
- **Language Aware**: Auto-detects and highlights `JSX`, `TSX`, `JS`, `CSS`, `HTML`, and `JSON` based on file extension.
- **Save with ease**: Full keyboard support with `Ctrl + S` integration for instant backend synchronization.

### 📂 Advanced File System
- **Recursive Tree Logic**: A custom-built recursive file explorer that supports infinite nesting of folders and files.
- **Inline Controls**: Quick-action buttons (New File / New Folder) that appear on hover for specific directories.
- **Real-time Sync**: Every file operation is persisted in a real Node.js environment, not just local storage.

### 🎨 Design & Aesthetics
- **Seamless Theme Switching**: Toggle between a pixel-perfect **VS Code Dark** and **Light** theme with smooth CSS transitions.
- **Micro-animations**: Subtle hover effects, pulsing save indicators, and smooth-scrolling trees for a premium feel.
- **Responsive Layout**: Resizable components that maintain the classic Activity Bar, Sidebar, and Editor stack.

---

## 🏗️ Architecture Overview

The project follows a clean, modular **Monolithic Architecture** divided into two main ecosystems:

- **Frontend**: A React-powered Single Page Application (SPA) using **Tailwind CSS v4** for styling and **Axios** for state-driven communication with the API.
- **Backend**: A robust **Express.js** API using **Mongoose** for data persistence and **fs/promises** for low-level file system manipulation.

---

## 🚀 Getting Started

### 1️⃣ Clone & Install
```bash
git clone https://github.com/Mrinal-Agrawal21/copilot-on-browser.git
cd copilot-on-browser
```

### 2️⃣ Configure Backend
Navigate to the `backend` folder and install dependencies:
```bash
cd backend
npm install
```
Create a `.env` file:
```env
PORT = 3000
MONGODB_URI = your_mongodb_uri
CORS_ORIGIN = http://localhost:5173
ACCESS_TOKEN_SECRET = your_token_secret
REFRESH_TOKEN_SECRET = your_token_secret
```
Run the server:
```bash
npm run dev
```

### 3️⃣ Launch Frontend
Navigate to the `frontend` folder and install dependencies:
```bash
cd ../frontend
npm install
```
Run the client:
```bash
npm run dev
```

---

## 🗺️ Roadmap
- [ ] **Multi-file Tabs**: Switch between multiple open files.
- [ ] **Terminal Integration**: A real-time integrated terminal using xterm.js.
- [ ] **Git Support**: Basic git commit/push actions directly from the sidebar.
- [ ] **Live Collaboration**: real-time co-authoring using WebSockets.

---

## 🤝 Contributing
Contributions are what make the open-source community such an amazing place to learn, inspire, and create. Any contributions you make are **greatly appreciated**.

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📜 License
Distributed under the **ISC License**. See `LICENSE` for more information.

**Crafted with ❤️ by Mrinal Agrawal**
