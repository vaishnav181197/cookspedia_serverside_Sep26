const express=require('express')
const jwtmiddleware=require('../Middlewares/jwtMiddleware')

const userController=require('../Controllers/userController')
const recipeController=require('../Controllers/recipeController')
const testimonyController=require('../Controllers/testimonyController')

const router=express.Router()

router.post('/signup',userController.userSignUp)
router.post('/signin',userController.userSignIn)

router.get('/popular',recipeController.popularRecipes)
router.get('/allrecipes',recipeController.allRecipes)
router.get('/recipe/:rid',jwtmiddleware,recipeController.getRecipeDetails)

router.post('/addtestimony',testimonyController.addTestimony)
router.get('/approvedtestimonies',testimonyController.approvedTestimonies)



module.exports=router