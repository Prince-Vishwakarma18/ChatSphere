import express from 'express';
import { signup, login, logout } from '../Controller/authController.js';
import upload from '../Middleware/upload.js';
import { loginLimiter, signupLimiter } from '../Middleware/rateLimiter.js';

const router = express.Router();

router.post('/signup', signupLimiter, upload.single('profilePic'), signup);
router.post('/login',loginLimiter ,login);
router.get('/logout', logout);

export default router;
