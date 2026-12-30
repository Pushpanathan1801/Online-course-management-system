const express = require('express');
const router = express.Router();
const {
  getAssignments,
  createAssignment,
  submitAssignment,
  gradeSubmission
} = require('../controllers/assignmentController');
const { protect, authorize } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

router.get('/', protect, getAssignments);
router.post('/', protect, authorize('INSTRUCTOR', 'ADMIN'), upload.single('attachment'), createAssignment);
router.post('/:id/submit', protect, upload.single('submission'), submitAssignment);
router.put('/submissions/:submissionId/grade', protect, authorize('INSTRUCTOR', 'ADMIN'), gradeSubmission);

module.exports = router;
