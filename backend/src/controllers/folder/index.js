import fs from "fs/promises";
import path from "path";
import { asyncHandler } from "../../utils/AsyncHandler.js";
import { handleSuccess } from "../../utils/responseHandler.js";
import { ApiError } from "../../utils/ApiError.js";

// Helper to build a recursive tree
const buildTree = async (dirPath) => {
    const items = await fs.readdir(dirPath, { withFileTypes: true });
    const tree = [];

    for (const item of items) {
        const fullPath = path.join(dirPath, item.name);
        if (item.isDirectory()) {
            tree.push({
                name: item.name,
                type: 'folder',
                children: await buildTree(fullPath)
            });
        } else {
            tree.push({
                name: item.name,
                type: 'file'
            });
        }
    }
    return tree;
};

export const createFolder = asyncHandler(async (req, res) => {
    const { name, parentPath = "" } = req.body;

    if (!name) {
        throw new ApiError(400, "Folder name is required");
    }

    const tempDir = path.join(process.cwd(), "temp");
    const targetDir = path.join(tempDir, parentPath, name);
    
    try {
        await fs.mkdir(targetDir, { recursive: true });
        return handleSuccess(res, { path: targetDir }, "Folder created successfully");
    } catch (error) {
        throw new ApiError(500, `Error creating folder: ${error.message}`);
    }
});

export const updateFolder = asyncHandler(async (req, res) => {
    const { name, newName, parentPath = "" } = req.body;

    if (!name || !newName) {
        throw new ApiError(400, "Both old and new folder names are required");
    }

    const tempDir = path.join(process.cwd(), "temp");
    const oldPath = path.join(tempDir, parentPath, name);
    const newPath = path.join(tempDir, parentPath, newName);

    try {
        await fs.rename(oldPath, newPath);
        return handleSuccess(res, { path: newPath }, "Folder renamed successfully");
    } catch (error) {
        if (error.code === 'ENOENT') throw new ApiError(404, "Folder not found");
        throw new ApiError(500, `Error renaming folder: ${error.message}`);
    }
});

export const deleteFolder = asyncHandler(async (req, res) => {
    const { name, parentPath = "" } = req.body;

    if (!name) {
        throw new ApiError(400, "Folder name is required");
    }

    const tempDir = path.join(process.cwd(), "temp");
    const folderPath = path.join(tempDir, parentPath, name);

    try {
        await fs.rm(folderPath, { recursive: true, force: true });
        return handleSuccess(res, null, "Folder deleted successfully");
    } catch (error) {
        if (error.code === 'ENOENT') throw new ApiError(404, "Folder not found");
        throw new ApiError(500, `Error deleting folder: ${error.message}`);
    }
});

export const listFoldersAndFiles = asyncHandler(async (req, res) => {
    const tempDir = path.join(process.cwd(), "temp");
    
    try {
        await fs.mkdir(tempDir, { recursive: true });
        const result = await buildTree(tempDir);
        return handleSuccess(res, result, "Files and folders tree fetched successfully");
    } catch (error) {
        throw new ApiError(500, `Error fetching tree: ${error.message}`);
    }
});
