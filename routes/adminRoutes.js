const express=require('express')
const router=express.Router()
const adminController=require('../controllers/adminControllers')
const adminSessionAuth=require('../middleware/adminAuth')
const {body,validationResult}=require('express-validator')

//Admin
router.get('/dashboard',adminSessionAuth.checkSession,adminController.getdashboard)

router.route('/signup')
.get(adminController.getsignup)
.post(body('email').isEmail().withMessage(`Email id already exist`),adminController.postsignup)

router.route('/login')
.get(adminSessionAuth.isLogin,adminController.getlogin)
.post(body('email').isEmail().withMessage(`Invalid email or password`),adminController.postlogin)

router.get('/logout',adminController.getlogout)

//Admin - User: Add, Edit, Delete 

router.route('/add-user')
.post(body('email').isEmail().withMessage(`Email id already exist`),adminController.postAddUser)

router.route('/edit-user/:id')
.post(adminController.postEditUser)

router.route('/delete-user/:id')
.post(adminController.postDeleteUser)


module.exports=router