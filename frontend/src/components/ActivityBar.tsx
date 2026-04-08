import React from 'react';
import { Files, Search, GitGraph, Play, LayoutGrid, Settings, UserCircle, Sun, Moon } from 'lucide-react';

interface ActivityBarProps {
    onThemeToggle: () => void;
    currentTheme: 'dark' | 'light';
}

const ActivityBar: React.FC<ActivityBarProps> = ({ onThemeToggle, currentTheme }) => {
    return (
        <div className="w-12 h-screen bg-vscode-activityBar flex flex-col items-center py-4 justify-between border-r border-vscode-border">
            <div className="flex flex-col gap-6 items-center w-full">
                <div className="text-vscode-textSelected cursor-pointer border-l-2 border-white pl-1 w-full flex justify-center">
                   <Files size={24} />
                </div>
                <Search size={24} className="text-vscode-text hover:text-white cursor-pointer" />
                <GitGraph size={24} className="text-vscode-text hover:text-white cursor-pointer" />
                <Play size={24} className="text-vscode-text hover:text-white cursor-pointer" />
                <LayoutGrid size={24} className="text-vscode-text hover:text-white cursor-pointer" />
            </div>
            
            <div className="flex flex-col gap-6 items-center">
                <div onClick={onThemeToggle} className="text-vscode-text hover:text-white cursor-pointer transition-transform active:scale-90">
                    {currentTheme === 'dark' ? <Sun size={24} /> : <Moon size={24} className="text-yellow-400" />}
                </div>
                <UserCircle size={24} className="text-vscode-text hover:text-white cursor-pointer" />
                <Settings size={24} className="text-vscode-text hover:text-white cursor-pointer" />
            </div>
        </div>
    );
};

export default ActivityBar;
