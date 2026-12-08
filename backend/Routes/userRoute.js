import express from "express";
const router = express.Router();
import { protectRoute } from "../Middleware/protectRoute.js";
import { getUserForSidebar, getUserByUsername } from "../Controller/userController.js";

router.get("/all", protectRoute, getUserForSidebar);
router.get("/:username", protectRoute, getUserByUsername);

export default router;
