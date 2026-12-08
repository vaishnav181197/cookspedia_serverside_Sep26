const testimonies=require('../Models/testimonyModel')


//to add testimony by guest user
exports.addTestimony=async(req,res)=>{
    const {name,email,testimony}=req.body
    const newTestimony=await testimonies.create({name,email,testimony})
    res.status(201).json(newTestimony)
}


//list all approved testimonies
exports.approvedTestimonies=async(req,res)=>{
    const approvedList=await testimonies.find({status:'approved'})
    res.status(200).json(approvedList)
}