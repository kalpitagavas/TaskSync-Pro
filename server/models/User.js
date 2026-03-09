const mongoose=require('mongoose');
const bcrypt=require('bcryptjs')
const UserSchema= new mongoose.Schema({
    name:{type:String,required:true},
    email:{type:String,required:true,trim:true,unique:true,match:[
            /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
            'Please add a valid email'
        ]},
    password:{type:String,required:[true,'Please Enter a Password'],minlength:6,select:false}, //select false will not send password in get method 
    role:{type:String,enum:['manager','employee'],default:'employee'}

},{timestamps:true})


//this function will run everytime when user login
UserSchema.pre('save',async function(){
    //if the password not modified move to next step
    if(!this.isModified('password')) return 
        //create 10 round of salt
    const salt=await bcrypt.genSalt(10);
    //add salt
    this.password=await bcrypt.hash(this.password,salt)
    
})

const User=mongoose.model('User',UserSchema)
module.exports=User