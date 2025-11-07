
import { Router } from 'express';
import * as ctrl from '../controllers/userController.js';

const router = Router();

router.post('/register', ctrl.register);
router.post('/login', ctrl.login);

export default router;
