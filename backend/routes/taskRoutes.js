const express = require('express');
const router = express.Router();
const { getTasksByProject, createTask, updateTaskStatus } = require('../controllers/taskController');
const { protect } = require('../middleware/authMiddleware');

router.route('/').post(protect, createTask);
router.route('/:projectId').get(protect, getTasksByProject);
router.route('/:id/status').patch(protect, updateTaskStatus);

module.exports = router;
