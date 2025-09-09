const User = require('../models/User')
const bcrypt = require('bcrypt')
const {body,validationResult}=require('express-validator')

exports.getHome = async(req, res) => {
    const name=req.session.user.name
    res.render('user/home', { title: 'Homepage', message: name })
}

exports.getSignup = (req, res) => {
    res.render('user/signup',{errors:''})
}
exports.postSignup = async (req, res) => {
    try {
        const { name, email, password } = req.body
        const errors=validationResult(req)
        const existUser = await User.findOne({ email })

        if (existUser) {
            return res.render('user/signup',{errors:errors.array()[0].msg})
        }

        const hashedPassword = await bcrypt.hash(password, 10)

        const user = new User({ name, email, password: hashedPassword, role:'user' })
        await user.save()

        res.render('user/login',{errors:''})
    } catch (err) {
        console.log(`Server Error,${err}`)
    }
}

exports.getLogin = (req, res) => {
    res.render('user/login',{errors:''})
}
exports.postLogin = async (req, res) => {
    try {
        const { email, password } = req.body
        const errors=validationResult(req)

        const user = await User.findOne({ email })
        if (!user) {
            return res.render('user/login',{errors:errors.array()[0].msg})
        }

        const isMatch = await bcrypt.compare(password, user.password)
        if (!isMatch) {
            return res.status(400).send(`Invalid email or password`)
        }

        req.session.user={name:user._id, email:user.email, name:user.name}
        await req.session.save(err => {
            if (err) return res.status(500).send(`Create Session failed`)
            res.redirect('/home')
        })

    } catch (err) {
        console.log(`Server Error,${err}`)
    }
}

exports.Logout = (req, res) => {
    req.session.user = null
    res.redirect('/login')
}