const User=require('../models/user')
const bcrypt=require('bcrypt')

exports.getHome=(req,res)=>{
    res.render('home',{title:'Welcome',message:'This is homepage'})
}

exports.getSignup=(req,res)=>{
    res.render('signup')
}
exports.postSignup=async(req,res)=>{
    const {name,email,password}=req.body
    const existUser= await User.findOne({email})

    if(existUser){
        return res.status(400).send(`Invalid email or password`)
    }

    const hashedPassword= await bcrypt.hash(password,10)
    
    const user= new User({name,email,password:hashedPassword})
    await user.save()

    res.render('login')
}

exports.getLogin=(req,res)=>{
    res.render('login')
}
exports.postLogin=(req,res)=>{
    res.redirect('/home')
}

exports.Logout=(req,res)=>{
    res.render('login')
}