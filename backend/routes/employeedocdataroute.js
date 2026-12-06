import express from 'express';
import { putempdoc } from '../controllers/employeedocdata.js';
const router = express.Router();
router.post('/employeedoc', putempdoc);
export default router;