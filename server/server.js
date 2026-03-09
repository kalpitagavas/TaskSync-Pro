const express=require('express');
require('dotenv').config();
const cors=require('cors');
const connectDB = require('./config/db');
const UserRouter = require('./routes/UserRoutes');

const app=express();
app.use(cors());
app.use(express.json())

connectDB();

/**
 * @route:GET
 * @desc :checking route
 * @access : public
 */
app.get('/',(req,res)=>{
    res.status(201).json({message:'checking routes'})
})
app.use('/api/user',UserRouter)
const PORT= process.env.PORT || 5000;

app.listen(PORT,()=>{
    console.log(`Successfully connected ${PORT}`)
})