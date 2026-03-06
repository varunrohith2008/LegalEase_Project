import express from 'express';
import {
    analyzeProblem,
    getFullDetails,
    getUserSessions,
    markSessionAsRead,
    deleteSession
} from '../controllers/legalController.js';
import { protect } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.post('/analyze', protect, analyzeProblem);
router.post('/:sessionId/details', protect, getFullDetails);
router.get('/', protect, getUserSessions);
router.patch('/:sessionId/read', protect, markSessionAsRead);
router.delete('/:sessionId', protect, deleteSession);

export default router;
