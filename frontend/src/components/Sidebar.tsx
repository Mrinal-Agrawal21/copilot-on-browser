import React, { useState, useEffect } from 'react';
import { ChevronDown, ChevronRight, FileCode, FilePlus, FolderPlus, RotateCcw, ChevronsUp, FolderOpen, Folder } from 'lucide-react';
import axios from 'axios';

interface FileSystemItem {
    name: string;
    type: 'file' | 'folder';
    children?: FileSystemItem[];
}

interface SidebarProps {
    onFileSelect: (fileName: string, parentPath: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ onFileSelect }) => {
    const [tree, setTree] = useState<FileSystemItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [collapsed, setCollapsed] = useState(false);

    const fetchExplorer = async () => {
        try {
            setLoading(true);
            const response = await axios.get('http://localhost:3000/api/v1/folder/list');
            if (response.data.success) {
                setTree(response.data.data);
            }
        } catch (error) {
            console.error("Error fetching explorer:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchExplorer();
    }, []);

    const createNewFile = async (parentPath: string = "") => {
        const name = prompt(`Enter file name in ${parentPath || 'root'}:`);
        if (!name) return;
        try {
            await axios.post('http://localhost:3000/api/v1/file/create', { name, parentPath, content: "" });
            fetchExplorer();
        } catch (error) {
            console.error("Error creating file:", error);
            alert("Error creating file");
        }
    };

    const createNewFolder = async (parentPath: string = "") => {
        const name = prompt(`Enter folder name in ${parentPath || 'root'}:`);
        if (!name) return;
        try {
            await axios.post('http://localhost:3000/api/v1/folder/create', { name, parentPath });
            fetchExplorer();
        } catch (error) {
            console.error("Error creating folder:", error);
            alert("Error creating folder");
        }
    };

    const FileTreeItem: React.FC<{ item: FileSystemItem, depth: number, parentPath: string }> = ({ item, depth, parentPath }) => {
        const [isOpen, setIsOpen] = useState(false);
        const currentPath = parentPath ? `${parentPath}/${item.name}` : item.name;

        if (item.type === 'file') {
            return (
                <div 
                    className="flex items-center gap-2 py-1 hover:bg-vscode-explorerHover cursor-pointer group"
                    style={{ paddingLeft: `${depth * 16}px` }}
                    onClick={() => onFileSelect(item.name, parentPath)}
                >
                    <div className="w-[14px]" />
                    <FileCode size={16} className={item.name.endsWith('.js') ? "text-yellow-400" : "text-blue-400"} />
                    <span className="text-[13px] group-hover:text-white truncate">{item.name}</span>
                </div>
            );
        }

        return (
            <div>
                <div 
                    className="flex items-center justify-between pr-2 py-1 hover:bg-vscode-explorerHover cursor-pointer group"
                    style={{ paddingLeft: `${depth * 16}px` }}
                    onClick={() => setIsOpen(!isOpen)}
                >
                    <div className="flex items-center gap-2 overflow-hidden">
                        {isOpen ? <ChevronDown size={14} className="text-vscode-text" /> : <ChevronRight size={14} className="text-vscode-text" />}
                        {isOpen ? <FolderOpen size={16} className="text-blue-400 opacity-80" /> : <Folder size={16} className="text-blue-400 opacity-80" />}
                        <span className="text-[13px] group-hover:text-white truncate">{item.name}</span>
                    </div>
                    <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <FilePlus size={14} className="hover:text-white" onClick={(e) => { e.stopPropagation(); createNewFile(currentPath); }} />
                        <FolderPlus size={14} className="hover:text-white" onClick={(e) => { e.stopPropagation(); createNewFolder(currentPath); }} />
                    </div>
                </div>
                {isOpen && item.children?.map((child, index) => (
                    <FileTreeItem key={index} item={child} depth={depth + 1} parentPath={currentPath} />
                ))}
            </div>
        );
    };

    return (
        <div className="w-64 h-screen bg-vscode-sidebar flex flex-col border-r border-vscode-border transition-colors duration-200">
            {/* Explorer Header */}
            <div className="px-4 py-2 text-[11px] font-bold text-vscode-text tracking-wider uppercase flex justify-between items-center group">
                <span>Explorer</span>
                <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <FilePlus size={16} className="cursor-pointer hover:text-white" onClick={() => createNewFile("")} />
                    <FolderPlus size={16} className="cursor-pointer hover:text-white" onClick={() => createNewFolder("")} />
                    <RotateCcw size={16} className="cursor-pointer hover:text-white" onClick={fetchExplorer} />
                    <ChevronsUp size={16} className="cursor-pointer hover:text-white" onClick={() => setCollapsed(!collapsed)} />
                </div>
            </div>
            
            <div className="flex flex-col overflow-y-auto">
                <div 
                    className="flex items-center gap-1 px-4 py-1 hover:bg-vscode-explorerHover cursor-pointer text-vscode-textSelected"
                    onClick={() => setCollapsed(!collapsed)}
                >
                    {collapsed ? <ChevronRight size={16} /> : <ChevronDown size={16} />}
                    <span className="text-[13px] font-bold uppercase tracking-tighter">Temp Directory</span>
                </div>
                
                {!collapsed && (
                    <div className="flex flex-col">
                        {loading && tree.length === 0 ? (
                            <div className="px-8 py-2 text-[12px] opacity-50 italic">Loading...</div>
                        ) : tree.length === 0 ? (
                            <div className="px-8 py-2 text-[12px] opacity-50 italic">Empty Folder</div>
                        ) : (
                            tree.sort((a) => (a.type === 'folder' ? -1 : 1)).map((item, index) => (
                                <FileTreeItem key={index} item={item} depth={2} parentPath="" />
                            ))
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Sidebar;
