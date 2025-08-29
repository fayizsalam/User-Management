const express=require('express')
const router=express.Router()
const adminController=require('../controllers/adminControllers')
const adminSessionAuth=require('../middleware/adminSessionAuth')

//Admin
router.get('/dashboard',adminSessionAuth.checkSession,adminController.getdashboard)

router.route('/signup')
.get(adminController.getsignup)
.post(adminController.postsignup)

router.route('/login')
.get(adminSessionAuth.isLogin,adminController.getlogin)
.post(adminController.postlogin)

router.get('/logout',adminController.getlogout)


module.exports=router