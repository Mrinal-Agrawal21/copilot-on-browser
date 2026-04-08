import fs from "fs/promises";
import path from "path";
import { asyncHandler } from "../../utils/AsyncHandler.js";
import { handleSuccess } from "../../utils/responseHandler.js";
import { ApiError } from "../../utils/ApiError.js";

export const createFile = asyncHandler(async (req, res) => {
    const { name, content = "", parentPath = "" } = req.body;

    if (!name) {
        throw new ApiError(400, "File name is required");
    }

    const tempDir = path.join(process.cwd(), "temp");
    const targetFile = path.join(tempDir, parentPath, name);
    const targetDir = path.dirname(targetFile);
    
    try {
        await fs.mkdir(targetDir, { recursive: true });
        await fs.writeFile(targetFile, content);
        return handleSuccess(res, { path: targetFile }, "File created successfully");
    } catch (error) {
        throw new ApiError(500, `Error creating file: ${error.message}`);
    }
});

export const updateFile = asyncHandler(async (req, res) => {
    const { name, newName, content, parentPath = "" } = req.body;

    if (!name) {
        throw new ApiError(400, "File name is required");
    }

    const tempDir = path.join(process.cwd(), "temp");
    const filePath = path.join(tempDir, parentPath, name);

    try {
        await fs.access(filePath);

        if (newName) {
            const newFilePath = path.join(tempDir, parentPath, newName);
            await fs.rename(filePath, newFilePath);
            if (content !== undefined) {
                await fs.writeFile(newFilePath, content);
            }
            return handleSuccess(res, { path: newFilePath }, "File updated successfully");
        } else if (content !== undefined) {
            await fs.writeFile(filePath, content);
            return handleSuccess(res, { path: filePath }, "Content updated successfully");
        }
    } catch (error) {
        if (error.code === 'ENOENT') throw new ApiError(404, "File not found");
        throw new ApiError(500, `Error updating file: ${error.message}`);
    }
});

export const deleteFile = asyncHandler(async (req, res) => {
    const { name, parentPath = "" } = req.body;

    if (!name) {
        throw new ApiError(400, "Name is required");
    }

    const tempDir = path.join(process.cwd(), "temp");
    const filePath = path.join(tempDir, parentPath, name);

    try {
        await fs.unlink(filePath);
        return handleSuccess(res, null, "File deleted successfully");
    } catch (error) {
        if (error.code === 'ENOENT') throw new ApiError(404, "File not found");
        throw new ApiError(500, `Error deleting file: ${error.message}`);
    }
});

export const readFileContent = asyncHandler(async (req, res) => {
    const { name, parentPath = "" } = req.query;

    if (!name) {
        throw new ApiError(400, "Name is required");
    }

    const tempDir = path.join(process.cwd(), "temp");
    const filePath = path.join(tempDir, parentPath, name);

    try {
        const content = await fs.readFile(filePath, "utf-8");
        return handleSuccess(res, { content }, "Fetched successfully");
    } catch (error) {
        if (error.code === 'ENOENT') throw new ApiError(404, "File not found");
        throw new ApiError(500, `Error reading file: ${error.message}`);
    }
});
