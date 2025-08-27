const User=require('../models/user')

exports.getHome=(req,res)=>{
    res.render('home')
}

exports.getSignup=(req,res)=>{
    res.render('signup')
}
exports.postSignup=(req,res)=>{
    res.render('signup')
}

exports.getLogin=(req,res)=>{
    res.render('login')
}
exports.postLogin=(req,res)=>{
    res.render('login')
}

exports.Logout=(req,res)=>{
    res.render('login')
}