import express from 'express';
import { signup, login, logout } from '../Controller/authController.js';
import upload from '../Middleware/upload.js';

const router = express.Router();

router.post('/signup', upload.single('profilePic'), signup);
router.post('/login', login);
router.get('/logout', logout);

export default router;
