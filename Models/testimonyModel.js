const mongoose=require('mongoose')

const testimonySchema=new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true
    },
    testimony:{
        type:String,
        required:true
    },
    status:{
        type:String,
        required:true,
        default:'pending'
    }
})


const testimonies=mongoose.model('testimonies',testimonySchema)

module.exports=testimonies