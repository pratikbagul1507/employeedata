import express from 'express';
import { putemp, matchemp, checkAuth, logout } from '../controllers/loginemmployee.js';
const router = express.Router();

router.post('/employee', putemp);
router.post('/employeematch', matchemp);
router.get('/check-auth', checkAuth);
router.post('/logout', logout);

export default router;