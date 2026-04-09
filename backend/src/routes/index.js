import { Router } from "express";
import folderRouter from "./folder/index.js";
import fileRouter from "./file/index.js";
import userRouter from "./user/index.js";
import runRouter from "./run/index.js";

const router = Router();

router.get("/", (req, res) => {
  res.json({ message: "Welcome to Sheryians API" });
});

router.use('/folder', folderRouter);
router.use('/file', fileRouter);
router.use('/users', userRouter);
router.use('/run', runRouter);

export default router;
