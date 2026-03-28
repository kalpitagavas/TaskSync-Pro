const express=require('express');
const { createTask, getTask, updateStatusById, deleteById, getAllTask, getTaskStats, getOverdueTasks, empPerformance } = require('../controller/TaskController');
const { protect, authorize } = require('../middleware/authMiddleware');
const router=express.Router();
// --- ROUTES ---

// Managers only: Create a task
router.post('/create',protect,authorize,createTask);

// Employees: Get tasks assigned to ME
router.get('/my-tasks',protect,getTask);

// Everyone Update a specific task
router.put('/updateTask/:id',protect,updateStatusById);

//Manager can soft delete
router.delete('/deleteTask/:id',protect,authorize,deleteById);

// --- ANALYTICS (Manager Only) ---
router.get('/getAllTask',protect,authorize,getAllTask);
router.get('/getTaskStats',protect,authorize,getTaskStats);
router.get('/overdue',protect,authorize,getOverdueTasks);
router.get('/empPerformance',protect,authorize,empPerformance)
module.exports = router