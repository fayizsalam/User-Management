const express=require('express')
const router=express.Router()
const userController=require('../controllers/userControllers')
const userSessionAuth=require('../middleware/userAuth')
const {body,validatorResult}=require('express-validator')


//User
router.get('/home',userSessionAuth.checkSession,userController.getHome)

router.route('/signup')
.get(userSessionAuth.isLogin,userController.getSignup)
.post(body('email').isEmail().withMessage(`Email id already exist`),userController.postSignup)

router.route('/login')
.get(userSessionAuth.isLogin,userController.getLogin)
.post(body('email').isEmail().withMessage(`Invalid email or password`),userController.postLogin)

router.get('/logout',userSessionAuth.checkSession,userController.Logout)



module.exports=router