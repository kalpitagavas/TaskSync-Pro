const Task = require("../models/Tasks");

// CREATE TASK
const createTask = async (req, res) => {
    try {
        const task = await Task.create({ ...req.body, assignedBy: req.user._id });
        res.status(200).json({ message: 'Task Created', success: true, data: task });
    } catch (err) {
        res.status(401).json({ error: err.message, success: false });
    }
};

// GET ALL MY TASKS
const getTask = async (req, res) => {
    try {
        // Find tasks where I am the employee AND it's not deleted
        const tasks = await Task.find({ assignedTo: req.user._id, isDeleted: false })
            .populate('assignedBy', 'name email')
            .sort({ priority: -1, deadline: 1 });

        res.status(200).json({ message: 'All tasks fetched', success: true, data: tasks });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};

// UPDATE STATUS
const updateStatusById = async (req, res) => {
    try {
        const task = await Task.findById(req.params.id);
        if (!task) return res.status(404).json({ message: 'Task not found' });

        // Security: Allow if user is the Manager OR the assigned Employee
        const isAuthorized = task.assignedBy.toString() === req.user._id.toString() || 
                             task.assignedTo.toString() === req.user._id.toString();

        if (!isAuthorized) {
            return res.status(403).json({ message: 'Not authorized' });
        }

        const updatedTask = await Task.findByIdAndUpdate(
            req.params.id,
            { 
                status: req.body.status, 
                completeAt: req.body.status === 'Complete' ? Date.now() : null 
            },
            { new: true }
        );

        res.status(200).json({ success: true, data: updatedTask });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};

// SOFT DELETE
const deleteById = async (req, res) => {
    try {
        const task = await Task.findById(req.params.id);
        if (!task) return res.status(404).json({ message: 'Task not found' });

        // Only the Manager (assignedBy) should be able to delete!
        if (task.assignedBy.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: 'Only the manager can delete this task' });
        }

        await Task.findByIdAndUpdate(req.params.id, { isDeleted: true });
        res.status(200).json({ success: true, message: 'Deleted Successfully' });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};
//manager can see
const getAllTask=async(req,res)=>{
    try{
        const task=await Task.find({isDeleted:false}).populate('assignedTo','name email').populate('assignedBy','name email').sort({createdAt:-1})//newest first
        res.status(200).json({
            success: true,
            count: task.length,
            data: task
        });
    }
    catch(err){
        res.status(401).json({success:false,error:err.message})
    }
}
// 1. Task Statistics
const getTaskStats = async (req, res) => {
    try {
        const stats = await Task.aggregate([
            { $match: { isDeleted: false } }, 
            { $group: { _id: "$status", count: { $sum: 1 } } }
        ]);
        res.status(200).json({ success: true, data: stats });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};

// 2. Overdue Tasks
const getOverdueTasks = async (req, res) => {
    try {
        const tasks = await Task.find({
            deadline: { $lt: new Date() }, // Correct: $lt (Less Than)
            status: { $ne: 'Complete' },  // Use the exact string from your Enum
            isDeleted: false
        }).populate('assignedTo', 'name');

        res.status(200).json({ success: true, count: tasks.length, data: tasks });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};

// 3. Employee Performance
const empPerformance = async (req, res) => {
    try {
        const task = await Task.aggregate([
            { $match: { status: "Complete", isDeleted: false } },
            { $group: { _id: "$assignedTo", totalCompleted: { $sum: 1 } } },
            { $sort: { totalCompleted: -1 } } // Sort by the field we just created
        ]);
        res.status(200).json({ success: true, data: task });
    } catch (err) {
        res.status(400).json({ error: err.message, success: false });
    }
};
module.exports = { 
    createTask, 
    getTask, 
    updateStatusById, 
    deleteById, 
    getAllTask, 
    getTaskStats, 
    getOverdueTasks, 
    empPerformance 
};