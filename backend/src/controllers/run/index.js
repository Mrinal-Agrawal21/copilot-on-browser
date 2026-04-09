import { spawn } from "child_process";
import path from "path";
import { asyncHandler } from "../../utils/AsyncHandler.js";
import { handleSuccess } from "../../utils/responseHandler.js";
import { ApiError } from "../../utils/ApiError.js";

export const runCode = asyncHandler(async (req, res) => {
    const { name, parentPath = "" } = req.body;

    if (!name) {
        throw new ApiError(400, "File name is required to run");
    }

    const tempDir = path.join(process.cwd(), "temp");
    const filePath = path.join(tempDir, parentPath, name);

    // Only supporting JS for now
    if (!name.endsWith(".js")) {
        throw new ApiError(400, "Currently only .js files are supported for console execution");
    }

    try {
        const child = spawn("node", [filePath]);
        let output = "";
        let error = "";

        child.stdout.on("data", (data) => {
            output += data.toString();
        });

        child.stderr.on("data", (data) => {
            error += data.toString();
        });

        child.on("close", (code) => {
            return handleSuccess(res, { 
                output, 
                error, 
                exitCode: code 
            }, "Execution completed");
        });

        // Safety timeout (10 seconds)
        setTimeout(() => {
            child.kill();
        }, 10000);

    } catch (err) {
        throw new ApiError(500, `Execution error: ${err.message}`);
    }
});
