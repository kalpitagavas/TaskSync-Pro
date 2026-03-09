const mongoose=require("mongoose")
const connectDB =async()=>{
    try{
        const connection=await mongoose.connect(process.env.MongoURL);
        console.log(`Connection to MongoDB is Successfull ${connection.connection.host}`)
    }
    catch(err){
        console.log(`Error in connection to MongoDB ${err}`)
    }

}
module.exports=connectDB