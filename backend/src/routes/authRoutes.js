import express from 'express';
import * as authController from '../controllers/authController.js';

const router = express.Router();

// GET /api/auth/me - Get current user
router.get('/me', authController.getCurrentUser);

// POST /api/auth/login - Login redirect
router.post('/login', authController.login);

// POST /api/auth/logout - Logout
router.post('/logout', authController.logout);

export default router;
