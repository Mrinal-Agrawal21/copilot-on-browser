import React, { useState, useEffect } from 'react';
import ActivityBar from './components/ActivityBar';
import Sidebar from './components/Sidebar';
import CodeEditor from './components/Editor';
import axios from 'axios';

function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [selectedFileName, setSelectedFileName] = useState<string>('');
  const [selectedParentPath, setSelectedParentPath] = useState<string>('');
  const [fileContent, setFileContent] = useState<string>('');
  const [isSaving, setIsSaving] = useState<boolean>(false);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  useEffect(() => {
    if (theme === 'light') {
      document.documentElement.classList.add('light');
    } else {
      document.documentElement.classList.remove('light');
    }
  }, [theme]);

  const handleFileSelect = async (fileName: string, parentPath: string) => {
    try {
        const response = await axios.get(`http://localhost:3000/api/v1/file/read`, {
            params: { name: fileName, parentPath }
        });
        if (response.data.success) {
            setSelectedFileName(fileName);
            setSelectedParentPath(parentPath);
            setFileContent(response.data.data.content);
        }
    } catch (error) {
        console.error("Error reading file:", error);
        alert("Failed to read file content");
    }
  };

  const handleSave = async () => {
    if (!selectedFileName) return;
    try {
        setIsSaving(true);
        const response = await axios.put('http://localhost:3000/api/v1/file/update', {
            name: selectedFileName,
            parentPath: selectedParentPath,
            content: fileContent
        });
        if (response.data.success) {
            console.log("File saved!");
        }
    } catch (error) {
        console.error("Error saving file:", error);
        alert("Failed to save file");
    } finally {
        setIsSaving(false);
    }
  };

  // Keyboard shortcut Ctrl+S
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault();
        handleSave();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedFileName, selectedParentPath, fileContent]);

  return (
    <div className="flex w-screen h-screen bg-vscode-editor overflow-hidden select-none text-vscode-text">
      {/* 1. Left Sidebar Stack */}
      <ActivityBar onThemeToggle={toggleTheme} currentTheme={theme} />
      <Sidebar onFileSelect={handleFileSelect} />
      
      {/* 2. Center Content (Editor) */}
      <CodeEditor 
        currentTheme={theme} 
        fileName={selectedFileName} 
        fileContent={fileContent} 
        onCodeChange={(val) => setFileContent(val || '')}
        onSave={handleSave}
      />

      {/* 3. Right Sidebar (Reserved for later) */}
      <div className="w-64 border-l border-vscode-border bg-vscode-sidebar hidden lg:block relative">
        {isSaving && (
            <div className="absolute top-2 right-2 flex items-center gap-2 text-[11px] opacity-70 animate-pulse">
                <div className="w-2 h-2 rounded-full bg-blue-400" />
                Saving...
            </div>
        )}
      </div>
    </div>
  );
}

export default App;
