const User = require('../models/User')
const bcrypt=require('bcrypt')

//Admin Signup
exports.getsignup=(req,res)=>{
    
    res.render('admin/signup')
}

exports.postsignup = async (req, res) => {
 
    const {name,email,password}=req.body

    const existAdmin= await User.findOne({email,role:'admin'})
    if(existAdmin){
        return res.status(400).send(`Invalid email or password`)
    }

    const hashedPassword=await bcrypt.hash(password,12)

    const admin= new User({name,email,password:hashedPassword,role:'admin'})
    await admin.save();
    res.redirect('/admin/login')
};

//Admin Login
exports.getlogin = (req, res) => {
    res.render('admin/login')
}


exports.postlogin = async(req, res) => {
    try{

    const {email,password}=req.body

    const Admin= await User.findOne({email,role:'admin'})
    if(!Admin){
        return res.status(400).send(`User not found`)
    }

    const isMatch= await bcrypt.compare(password,Admin.password)
    if(!isMatch){
        return res.status(400).send(`Invalid  password`)
    }
    
    req.session.user = {name:Admin._id,emial:Admin.email,name:Admin.name}

    res.redirect('/admin/dashboard')
}catch(err){
    console.log(`Server Error,${err}`)
}
}

//Admin Dashboard
exports.getdashboard = (req, res) => {
    const name=req.session.user.name
    res.render('admin/dashboard', { message: `${name}` })
}

//Admin Logout
exports.getlogout = (req, res) => {
    req.session.user = null
    res.redirect('/admin/login')
}