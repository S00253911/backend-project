import { Router } from 'express';
import { AuthController } from '../controllers/auth';
import { validate } from '../middleware/validate.middleware';
import { loginZSchema, registerZSchema } from '../models/users';
import { authenticateJWT, authenticateKey } from '../middleware/auth.middleware';
 
const router = Router();
const authController = new AuthController();

router.get('/me', authenticateJWT, authController.me);
router.post('/register', validate(registerZSchema), authController.register);
router.post('/login', validate(loginZSchema), authController.login);

export default router;
