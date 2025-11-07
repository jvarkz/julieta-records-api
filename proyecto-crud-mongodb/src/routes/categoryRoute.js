
import { Router } from 'express';
import * as ctrl from '../controllers/categoryController.js';
import { verifyToken } from '../middleware/verifyToken.js';

const router = Router();

router.get('/', ctrl.list);
router.get('/:id', ctrl.get);
router.post('/', verifyToken, ctrl.create);
router.put('/:id', verifyToken, ctrl.update);
router.delete('/:id', verifyToken, ctrl.remove);

export default router;
