const express=require('express')
const User = require('../models/User')
const bcrypt=require('bcryptjs');
const jwt=require('jsonwebtoken')

const Register=async(req,res)=>{
    try{
        const newUser = await User.create(req.body)
        if(!newUser){
            return res.status(401).json({message:'User is already there',success:false})
        }
        res.status(201).json({message:'New User is created',success:true,data:newUser})
    }
    catch(err){
        res.status(401).json({success:false,error:err.message})
    }
}


const Login=async(req,res)=>{
    try{
        const {email,password}=req.body
        const user=await User.findOne({email}).select('+password')
        if(!user){
            return res.status(401).json({success:false,message:'user not found'})
        }
        const isMatch=await bcrypt.compare(password,user.password)
        if(!isMatch){
            return res.status(401).json({success:false,message:'Password is incorrect'})
        }

        const token=await jwt.sign({id:user._id},process.env.JWT,{expiresIn:'3d'})
        res.status(200).json({success:true,message:`Welcome User ${user.name}`,data:{user,token}})
    }
    catch(err){
        res.status(500).json({success:false,error:err.message})
    }
}
// backend/controllers/userController.js
const getAllEmployees = async (req, res) => {
    try {
        // Find all users where role is employee
        const employees = await User.find({ role: 'employee' }).select('name _id');
        res.status(200).json({ success: true, data: employees });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};

module.exports={Register,Login,getAllEmployees}