import { Router } from "express";
import { runCode } from "../../controllers/run/index.js";

const router = Router();

router.post("/", runCode);

export default router;
