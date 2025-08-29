const express=require('express')
const router=express.Router()
const userController=require('../controllers/userControllers')
const userSessionAuth=require('../middleware/userSessionAuth')


//User
router.get('/home',userSessionAuth.checkSession,userController.getHome)

router.route('/signup')
.get(userSessionAuth.isLogin,userController.getSignup)
.post(userController.postSignup)

router.route('/login')
.get(userSessionAuth.isLogin,userController.getLogin)
.post(userController.postLogin)

router.get('/logout',userSessionAuth.checkSession,userController.Logout)



module.exports=router