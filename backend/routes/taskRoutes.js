import express from "express";
import { getTasks, createTask } from "../controllers/taskController.js";
import { protectRoute } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", protectRoute, getTasks);
router.post("/", protectRoute, createTask);

export default router;
