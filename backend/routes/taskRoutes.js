const express = require('express');
const {
  getTasks,
  getTaskStats,
  createTask,
  updateTask,
  deleteTask,
} = require('../controllers/taskController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(protect); // every task route requires a logged-in user

router.route('/').get(getTasks).post(createTask);
router.get('/stats', getTaskStats);
router.route('/:id').put(updateTask).delete(deleteTask);

module.exports = router;
