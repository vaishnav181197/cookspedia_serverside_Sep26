const recipes=require('../Models/recipeModel')


exports.popularRecipes=async(req,res)=>{
    const popularRecipeList=await recipes.find().sort({_id:-1}).limit(3)
    res.status(200).json(popularRecipeList)
}


exports.allRecipes=async(req,res)=>{
    const allRecipeList=await recipes.find()
    res.status(200).json(allRecipeList)
}

exports.getRecipeDetails=async(req,res)=>{
    const {rid}=req.params
    const recipeDetails=await recipes.findById(rid)
    res.status(200).json(recipeDetails)
}