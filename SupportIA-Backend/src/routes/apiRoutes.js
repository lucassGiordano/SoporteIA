import { Router } from 'express';
import { saveMessage, getMessages } from '../controllers/messageController.js';
import { getChatsByUserId } from '../controllers/chatController.js';
import { ping } from '../controllers/pingController.js';
import { login } from '../controllers/loginController.js';
import { verifyToken } from '../middlewares/authMiddleware.js';
import { getTikets } from '../controllers/tiketsController.js';


const router = Router();

// Endpoints de Mensajes
router.post('/save/message', saveMessage);
router.get('/messages', getMessages);

// Endpoints de Chats
router.get('/chats/:id',verifyToken, getChatsByUserId);

router.get('/tikets',verifyToken, getTikets);

router.get('/ping',ping);

router.post('/login',login)

router.get('/chats', verifyToken, getChatsByUserId);

export default router;