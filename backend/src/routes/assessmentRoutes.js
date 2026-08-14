import express from 'express';
import { getUserAssessments, createAssessment, deleteAssessment } from '../controllers/assessmentController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/')
  .get(protect, getUserAssessments)
  .post(protect, createAssessment);

router.route('/:id')
  .delete(protect, deleteAssessment);

export default router;
