import React from 'react';
import { X, Save } from 'lucide-react';
import Editor from '@monaco-editor/react';

interface EditorProps {
    currentTheme: 'dark' | 'light';
    fileName: string;
    fileContent: string;
    onCodeChange: (value: string | undefined) => void;
    onSave: () => void;
}

const CodeEditor: React.FC<EditorProps> = ({ currentTheme, fileName, fileContent, onCodeChange, onSave }) => {
    
    // Auto-detect language based on file extension
    const getLanguage = (name: string) => {
        if (name.endsWith('.js')) return 'javascript';
        if (name.endsWith('.ts')) return 'typescript';
        if (name.endsWith('.tsx')) return 'typescript'; // Monaco handles TSX as typescript usually
        if (name.endsWith('.css')) return 'css';
        if (name.endsWith('.html')) return 'html';
        if (name.endsWith('.json')) return 'json';
        return 'plaintext';
    };

    return (
        <div className="flex-1 h-screen bg-vscode-editor flex flex-col">
            {/* Tabs Bar */}
            <div className="flex bg-vscode-sidebar border-b border-vscode-border h-9 overflow-x-auto no-scrollbar justify-between">
                <div className="flex overflow-hidden">
                    {fileName && (
                        <div className="flex items-center gap-2 px-3 bg-vscode-editor text-white border-t border-t-blue-500 h-full cursor-pointer min-w-[120px]">
                            <span className="text-[12px] truncate">{fileName}</span>
                            <X size={14} className="hover:bg-vscode-activityBar rounded p-0.5" />
                        </div>
                    )}
                </div>
                
                {fileName && (
                    <div className="flex items-center px-4 hover:text-white cursor-pointer group" onClick={onSave} title="Save File (Ctrl+S)">
                        <Save size={16} className="text-vscode-text group-hover:text-blue-400" />
                        <span className="text-[11px] ml-1 opacity-0 group-hover:opacity-100 transition-opacity">Save</span>
                    </div>
                )}
            </div>

            {/* Breadcrumbs */}
            <div className="px-4 py-1 text-[12px] text-vscode-text flex items-center gap-1">
                <span>temp</span>
                <span className="opacity-50">&gt;</span>
                <span className="text-vscode-textSelected">{fileName || 'No file selected'}</span>
            </div>

            {/* Monaco Editor Area */}
            <div className="flex-1 overflow-hidden">
                {fileName ? (
                    <Editor
                        height="100%"
                        language={getLanguage(fileName)}
                        value={fileContent}
                        onChange={onCodeChange}
                        theme={currentTheme === 'dark' ? "vs-dark" : "light"}
                        options={{
                            fontSize: 14,
                            fontFamily: "'Fira Code', 'Cascadia Code', monospace",
                            minimap: { enabled: true },
                            scrollbar: {
                                verticalScrollbarSize: 10,
                                horizontalScrollbarSize: 10,
                            },
                            padding: { top: 10 },
                            smoothScrolling: true,
                            cursorBlinking: "smooth",
                            cursorSmoothCaretAnimation: "on",
                            formatOnPaste: true,
                            bracketPairColorization: { enabled: true },
                        }}
                    />
                ) : (
                    <div className="flex-1 flex flex-col items-center justify-center opacity-20 select-none">
                         <div className="text-6xl mb-4 font-bold tracking-tighter">VS CODE REPLICA</div>
                         <div className="text-sm">Select a file to start coding</div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CodeEditor;
