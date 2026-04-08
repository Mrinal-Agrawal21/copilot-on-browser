import { Router } from "express";
import { createFile, updateFile, deleteFile, readFileContent } from "../../controllers/file/index.js";

const router = Router();

router.post("/create", createFile);
router.put("/update", updateFile);
router.delete("/delete", deleteFile);
router.get("/read", readFileContent);

export default router;
