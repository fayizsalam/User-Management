const { name } = require('ejs');
const User = require('../models/User')
const bcrypt = require('bcrypt')

//Admin Signup
exports.getsignup = (req, res) => {

  res.render('admin/signup')
}

exports.postsignup = async (req, res) => {

  const { name, email, password } = req.body

  const existAdmin = await User.findOne({ email, role: 'admin' })
  if (existAdmin) {
    return res.status(400).send(`Invalid email or password`)
  }

  const hashedPassword = await bcrypt.hash(password, 12)

  const admin = new User({ name, email, password: hashedPassword, role: 'admin' })
  await admin.save();
  res.redirect('/admin/login')
};

//Admin Login
exports.getlogin = (req, res) => {
  res.render('admin/login')
}


exports.postlogin = async (req, res) => {
  try {

    const { email, password } = req.body

    const admin = await User.findOne({ email, role: 'admin' })
    if (!admin) {
      return res.status(400).send(`User not found`)
    }

    const isMatch = await bcrypt.compare(password, admin.password)
    if (!isMatch) {
      return res.status(400).send(`Invalid  password`)
    }

    req.session.user = { name: admin._id, emial: admin.email, name: admin.name }

    res.redirect('/admin/dashboard')
  } catch (err) {
    console.log(`Server Error,${err}`)
  }
}

//Admin Dashboard
exports.getdashboard = async (req, res) => {
  try {
    const q = req.query.q; // search query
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
      q: q // pass query back to EJS for input value
    });
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
};


//Admin Logout
exports.getlogout = (req, res) => {
  req.session.user = null
  res.redirect('/admin/login')
}

//Admin- Add-User
exports.postAddUser = async (req, res) => {
  try {
    const { name, email, password } = req.body
    console.log(name, email, password)
    const hashedPassword = await bcrypt.hash(password, 10)

    const user = await new User({ name, email, password: hashedPassword, role: 'user' })
    await user.save()
    res.redirect('/admin/dashboard')
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
}


//Admin- Edit-User
exports.postEditUser = async (req, res) => {
  try {
    const { name, email, password } = req.body
    console.log(name, email, password)

    const hashedPassword = await bcrypt.hash(password, 10)

    const updates = { name, email, password: hashedPassword }

    await User.findByIdAndUpdate(req.params.id, updates)

    res.redirect('/admin/dashboard')

  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
}

//Adin Delete-User
exports.postDeleteUser = async (req, res) => {
  try {

    const userId = req.params.id
    await User.findByIdAndDelete(userId)

    res.redirect('/admin/dashboard')
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
}