const express=require('express')

const userController=require('../Controllers/userController')
const recipeController=require('../Controllers/recipeController')


const router=express.Router()

router.post('/signup',userController.userSignUp)
router.post('/signin',userController.userSignIn)

router.get('/popular',recipeController.popularRecipes)
router.get('/allrecipes',recipeController.allRecipes)




module.exports=router