import React, { useState, useEffect } from 'react';
import ActivityBar from './components/ActivityBar';
import Sidebar from './components/Sidebar';
import CodeEditor from './components/Editor';
import BottomPanel from './components/BottomPanel';
import axios from 'axios';

function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [selectedFileName, setSelectedFileName] = useState<string>('');
  const [selectedParentPath, setSelectedParentPath] = useState<string>('');
  const [fileContent, setFileContent] = useState<string>('');
  const [isSaving, setIsSaving] = useState<boolean>(false);
  
  // Terminal / Preview States
  const [showPanel, setShowPanel] = useState<boolean>(false);
  const [panelMode, setPanelMode] = useState<'output' | 'preview'>('output');
  const [consoleOutput, setConsoleOutput] = useState<{ stdout: string; stderr: string; exitCode: number | null }>({
    stdout: '', stderr: '', exitCode: null
  });
  const [previewHTML, setPreviewHTML] = useState<string>('');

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
    }
  };

  const handleSave = async () => {
    if (!selectedFileName) return;
    try {
        setIsSaving(true);
        await axios.put('http://localhost:3000/api/v1/file/update', {
            name: selectedFileName,
            parentPath: selectedParentPath,
            content: fileContent
        });
    } catch (error) {
        console.error("Error saving file:", error);
    } finally {
        setIsSaving(false);
    }
  };

  const handleRun = async () => {
    if (!selectedFileName) return;

    // Mode Selection
    if (selectedFileName.endsWith('.html')) {
        setPanelMode('preview');
        setPreviewHTML(fileContent);
        setShowPanel(true);
    } else if (selectedFileName.endsWith('.js')) {
        setPanelMode('output');
        setShowPanel(true);
        setConsoleOutput({ stdout: 'Running script...\n', stderr: '', exitCode: null });
        
        try {
            const response = await axios.post('http://localhost:3000/api/v1/run', {
                name: selectedFileName,
                parentPath: selectedParentPath
            });
            if (response.data.success) {
                setConsoleOutput({
                    stdout: response.data.data.output,
                    stderr: response.data.data.error,
                    exitCode: response.data.data.exitCode
                });
            }
        } catch (error: any) {
            setConsoleOutput({
                stdout: '',
                stderr: error.response?.data?.message || 'Failed to connect to execution engine.',
                exitCode: 1
            });
        }
    } else {
        alert("Run is only supported for .js (Console) and .html (Preview) files.");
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
      <ActivityBar onThemeToggle={toggleTheme} currentTheme={theme} />
      <Sidebar onFileSelect={handleFileSelect} />
      
      <div className="flex-1 flex flex-col min-w-0">
          <CodeEditor 
            currentTheme={theme} 
            fileName={selectedFileName} 
            fileContent={fileContent} 
            onCodeChange={(val) => setFileContent(val || '')}
            onSave={handleSave}
            onRun={handleRun}
          />
          
          {showPanel && (
              <BottomPanel 
                mode={panelMode}
                output={consoleOutput}
                previewContent={previewHTML}
                onClose={() => setShowPanel(false)}
                onClear={() => setConsoleOutput({ stdout: '', stderr: '', exitCode: null })}
              />
          )}
      </div>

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
