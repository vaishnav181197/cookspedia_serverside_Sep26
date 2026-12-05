const mongoose=require('mongoose')

const userSchema=new mongoose.Schema({
    email:{
        type:String,
        required:true
    },
    username:{
        type:String,
        required:true
    },
    password:{
        type:String,
        required:true
    },
    picture:{
        type:String,
    },
    userType:{
        type:String,
        required:true,
        default:'user'
    }
})


const users=mongoose.model('users',userSchema)

module.exports=users