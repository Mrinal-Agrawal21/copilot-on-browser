import { Router } from "express";
import { createFolder, updateFolder, deleteFolder, listFoldersAndFiles } from "../../controllers/folder/index.js";

const router = Router();

router.post("/create", createFolder);
router.put("/update", updateFolder);
router.delete("/delete", deleteFolder);
router.get("/list", listFoldersAndFiles);

export default router;