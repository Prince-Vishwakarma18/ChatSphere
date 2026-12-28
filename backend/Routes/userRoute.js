import express from "express";
const router = express.Router();
import { protectRoute } from "../Middleware/protectRoute.js";
import { getUserForSidebar, getUserByUsername, updateProfile } from "../Controller/userController.js";
import upload from '../Middleware/upload.js';
import { updateProfileLimiter } from "../Middleware/rateLimiter.js";

router.get("/all", protectRoute, getUserForSidebar);
router.get("/:username", protectRoute, getUserByUsername);
router.patch('/update/',updateProfileLimiter, protectRoute, upload.single("profilePicture"), updateProfile);

export default router;
