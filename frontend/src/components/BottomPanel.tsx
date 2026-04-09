import React from 'react';
import { X, Terminal as TerminalIcon, Eye, Trash2 } from 'lucide-react';

interface BottomPanelProps {
    mode: 'output' | 'preview';
    output: { stdout: string; stderr: string; exitCode: number | null };
    previewContent: string;
    onClose: () => void;
    onClear: () => void;
}

const BottomPanel: React.FC<BottomPanelProps> = ({ mode, output, previewContent, onClose, onClear }) => {
    return (
        <div className="h-64 bg-vscode-sidebar border-t border-vscode-border flex flex-col transition-all duration-300">
            {/* Header / Tabs */}
            <div className="flex items-center justify-between px-4 border-b border-vscode-border h-9">
                <div className="flex gap-4 h-full">
                    <div className={`flex items-center gap-2 px-1 border-b-2 h-full cursor-pointer text-[12px] uppercase tracking-wider ${mode === 'output' ? 'border-blue-500 text-white' : 'border-transparent text-vscode-text'}`}>
                        <TerminalIcon size={14} /> Output
                    </div>
                </div>
                <div className="flex items-center gap-4">
                    <Trash2 size={16} className="text-vscode-text hover:text-white cursor-pointer" onClick={onClear} title="Clear Output" />
                    <X size={18} className="text-vscode-text hover:text-white cursor-pointer" onClick={onClose} />
                </div>
            </div>

            {/* Content Area */}
            <div className="flex-1 overflow-auto p-4 font-mono text-[13px] bg-vscode-editor">
                {mode === 'output' ? (
                    <div className="whitespace-pre">
                        {output.stdout && <div className="text-green-400">{output.stdout}</div>}
                        {output.stderr && <div className="text-red-400">{output.stderr}</div>}
                        {output.exitCode !== null && (
                            <div className="mt-2 text-vscode-text opacity-50 italic">
                                Process exited with code {output.exitCode}
                            </div>
                        )}
                        {!output.stdout && !output.stderr && <div className="text-vscode-text opacity-30 italic">No output yet. Run your code to see results.</div>}
                    </div>
                ) : (
                    <div className="h-full w-full bg-white rounded overflow-hidden">
                        <iframe 
                            srcDoc={previewContent}
                            title="Preview"
                            className="w-full h-full border-none"
                            sandbox="allow-scripts"
                        />
                    </div>
                )}
            </div>
        </div>
    );
};

export default BottomPanel;
