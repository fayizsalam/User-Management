const { name } = require('ejs');
const User = require('../models/User')
const bcrypt = require('bcrypt')
const { body, validationResult } = require('express-validator')


//Admin Signup
exports.getsignup = (req, res) => {
  const errors = validationResult(req)
  res.render('admin/signup', { errors: '' })
}

exports.postsignup = async (req, res) => {
  try {
    const { name, email, password } = req.body

    const errors = validationResult(req)

    const existAdmin = await User.findOne({ email, role: 'admin' })
    if (existAdmin) {
      return res.render('admin/signup', { errors: errors.array()[0].msg })
    }

    const hashedPassword = await bcrypt.hash(password, 12)

    const admin = new User({ name, email, password: hashedPassword, role: 'admin' })
    await admin.save();
    res.redirect('/admin/login')
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
}

//Admin Login
exports.getlogin = (req, res) => {
  res.render('admin/login', { errors: '' })
}


exports.postlogin = async (req, res) => {
  try {

    const { email, password } = req.body

    const errors = validationResult(req)

    const admin = await User.findOne({ email, role: 'admin' })
    if (!admin) {
      return res.render('admin/login', { errors: errors.array()[0].msg })
    }

    const isMatch = await bcrypt.compare(password, admin.password)
    if (!isMatch) {
      return res.render('admin/login', { errors: errors.array()[0].msg });
    }

    req.session.user = { id: admin._id, email: admin.email, name: admin.name }

    res.redirect('/admin/dashboard')
  } catch (err) {
    console.log(`Server Error,${err}`)
  }
}

//Admin Dashboard
exports.getdashboard = async (req, res) => {
  try {
    // search query
    const q = req.query.q;
    let query = {};

    if (q) {
      query = {
        $or: [
          { name: { $regex: q, $options: "i" } },   // case-insensitive
          { email: { $regex: q, $options: "i" } }
        ]
      };
    }

    const users = await User.find(query);
    const name = req.session.user.name

    res.render("admin/dashboard", {
      msg: name,
      users: users,
      q: q, // pass query back to EJS for input value
      errors:''
    });
    
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
};


//Admin Logout
exports.getlogout = (req, res) => {
  req.session.destroy(err=>{
    if(err){
      console.log(err)
      return res.redirect('/admin/dashboard')
    }
    res.clearCookie('connect.sid')
    res.redirect('/admin/login')
  })
  
}

//Admin- Add-User
exports.postAddUser = async (req, res) => {
  try {
    const { name, email, password } = req.body
    const errors = validationResult(req)

    // if (!errors.isEmpty()) {
    //   req.flash('error_msg', errors.array()[0].msg);
    //   return res.redirect('/admin/dashboard');
    // }

    const existUser = await User.findOne({ email })
    if (existUser) {
      req.flash('error_msg', 'Email already exists');
      return res.redirect('/admin/dashboard');
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    const user = await new User({ name, email, password: hashedPassword, role: 'user' })
    await user.save()

    req.flash('success_msg', 'User added successfully');
    res.redirect('/admin/dashboard');

  } catch (err) {
    console.error(err);
    req.flash('error_msg', 'Server error while adding user');
    res.redirect('/admin/dashboard');
  }
}


//Admin- Edit-User
exports.postEditUser = async (req, res) => {
  try {
    const { name, email, password } = req.body
   
    const hashedPassword = await bcrypt.hash(password, 10)

    const updates = { name, email, password: hashedPassword }

    await User.findByIdAndUpdate(req.params.id, updates)

    req.flash('success_msg', 'User updated successfully');

    res.redirect('/admin/dashboard')

  } catch (err) {
    console.error(err);
    req.flash('error_msg', 'Email id already exist');
    return res.redirect('/admin/dashboard');
  }
}

//Adin Delete-User
exports.postDeleteUser = async (req, res) => {
  try {

    const userId = req.params.id
    await User.findByIdAndDelete(userId)

    req.flash('success_msg', 'User Deleted Succesfully')
    
    res.redirect('/admin/dashboard')
  } catch (err) {
    console.error(err);
    req.flash('error_msg', 'User deleting failed')
    return res.redirect('/admin/dashboard');
  }
}