const express=require('express')
const router=express.Router()
const userController=require('../controllers/userControllers')
const adminController=require('../controllers/adminControllers')
const sessionAuth=require('../middleware/sessionAuth')

//User
router.get('/home',sessionAuth.checkSession,userController.getHome)

router.get('/signup',sessionAuth.isLogin,userController.getSignup)
router.post('/signup',userController.postSignup)

router.get('/login',sessionAuth.isLogin,userController.getLogin)
router.post('/login',userController.postLogin)

router.get('/logout',sessionAuth.checkSession,userController.Logout)

//Admin
router.get('/admin/dashboard',adminController.getdashboard)

router.get('/admin/login',adminController.getlogin)
router.post('/admin/login',adminController.postlogin)

router.get('/admin/logout',adminController.getlogout)




module.exports=router