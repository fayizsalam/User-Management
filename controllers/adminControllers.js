const User = require('../models/user')
const bcrypt = require('bcrypt')

exports.getlogin=(req,res)=>{
    res.render('admin/login')
}

exports.postlogin=(req,res)=>{
    const {username,password}=req.body
    console.log(username,password)
    res.redirect('/admin/dashboard')
}

exports.getdashboard=(req,res)=>{
    res.render('admin/dashboard',{message:'admin'})
}

exports.getlogout=(req,res)=>{
    res.redirect('/admin/login')
}