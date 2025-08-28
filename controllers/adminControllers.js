const User = require('../models/user')
const bcrypt = require('bcrypt')

exports.getlogin=(req,res)=>{
    res.render('admin/login')
}

exports.postlogin=(req,res)=>{

    req.session.user=true;

    res.redirect('/admin/dashboard')
}

exports.getdashboard=(req,res)=>{
    res.render('admin/dashboard',{message:'admin'})
}

exports.getlogout=(req,res)=>{
    req.session.user=null
    res.redirect('/admin/login')
}