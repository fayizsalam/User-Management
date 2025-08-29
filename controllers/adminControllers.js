const User = require('../models/user')

//Admin Signup
exports.getsignup=(req,res)=>{
    res.render('admin/signup')
}

exports.postsignup=(req,res)=>{
    res.redirect('/admin/login')
}

//Admin Login
exports.getlogin = (req, res) => {
    res.render('admin/login')
}


exports.postlogin = (req, res) => {

    req.session.user = true;

    res.redirect('/admin/dashboard')
}

//Admin Dashboard
exports.getdashboard = (req, res) => {
    res.render('admin/dashboard', { message: 'admin' })
}

//Admin Logout
exports.getlogout = (req, res) => {
    req.session.user = null
    res.redirect('/admin/login')
}