import express from "express";
import { protectRoute } from "../Middleware/protectRoute.js";
import upload from "../Middleware/upload.js";
import { getMessages, sendMessage } from "../Controller/messageController.js";
import { getMessagesLimiter, sendMessageLimiter } from "../Middleware/rateLimiter.js";
const router = express.Router();

router.post("/send/:receiverId",sendMessageLimiter, protectRoute, upload.single("image"), sendMessage);
router.get("/:receiverId",getMessagesLimiter, protectRoute, getMessages);

export default router;


