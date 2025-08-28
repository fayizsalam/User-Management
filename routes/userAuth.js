const express=require('express')
const router=express.Router()
const authController=require('../controllers/authControllers')
const sessionAuth=require('../middleware/sessionAuth')

router.get('/home',sessionAuth.checkSession,authController.getHome)

router.get('/signup',sessionAuth.isLogin,authController.getSignup)
router.post('/signup',authController.postSignup)

router.get('/login',sessionAuth.isLogin,authController.getLogin)
router.post('/login',authController.postLogin)

router.get('/logout',sessionAuth.checkSession,authController.Logout)

module.exports=router