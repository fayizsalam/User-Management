const express=require('express')
const router=express.Router()
const userController=require('../controllers/userControllers')
const adminController=require('../controllers/adminControllers')
const userSessionAuth=require('../middleware/userSessionAuth')
const adminSessionAuth=require('../middleware/adminSessionAuth')

//User
router.get('/home',userSessionAuth.checkSession,userController.getHome)

router.get('/signup',userSessionAuth.isLogin,userController.getSignup)
router.post('/signup',userController.postSignup)

router.get('/login',userSessionAuth.isLogin,userController.getLogin)
router.post('/login',userController.postLogin)

router.get('/logout',userSessionAuth.checkSession,userController.Logout)

//Admin
router.get('/admin/dashboard',adminSessionAuth.checkSession,adminController.getdashboard)

router.get('/admin/login',adminSessionAuth.isLogin,adminController.getlogin)
router.post('/admin/login',adminController.postlogin)

router.get('/admin/logout',adminController.getlogout)




module.exports=router