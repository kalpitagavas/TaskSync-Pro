const Task = require("../models/Tasks")

const  createTask=async(req,res)=>{
    try{
        const {title,description,status,deadline,assignedBy,assignedTo,isExtended,remark}=req.body
        const task=await Task.create({...req.body,assignedBy:req.user._id})
        res.status(200).json({message:'Task Created',success:true,data:task})
    }
    catch(err){
        res.status(401).json({error:err.message,success:false})
    }
}

const getTask=async(req,res)=>{
    try{
        const task=await Task.findById().populate('user', 'name email');
        if(!task){
            return res.status(401).json({message:'task is not there',success:false})
        }
        res.status(200).json({message:'all task',success:true,data:task})
    }
    catch(err){
        res.status(400).json({success:false,error:err.message})
    }
}
module.exports={getTask,createTask}