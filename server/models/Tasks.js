const mongoose=require('mongoose')

const TaskSchema=new mongoose.Schema({
    title:{type:String,required:true},
    description:{type:String,required:true},
    assignedTo: [{ 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User' 
}],
    assignedBy:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true},
    status:{type:String,enum:['Pending','Completed'],default:'Pending'},
    deadline:{type:Date,required:true},
    isExtended:{type:Boolean,default:false},
    completedAt:{type:Date},
    remark:{type:String},
    priority:{type:String,enum:['Low','Medium','High'],default:'Low'},isDeleted:{type:Boolean,default:false}
},{timestamps:true})

const Task= mongoose.model('Task',TaskSchema)
module.exports=Task