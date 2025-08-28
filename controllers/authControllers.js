const user = require('../models/user')
const User = require('../models/user')
const bcrypt = require('bcrypt')

exports.getHome = async(req, res) => {
    const name=req.session.user.name
    res.render('user/home', { title: 'Homepage', message: name })
}

exports.getSignup = (req, res) => {
    res.render('user/signup')
}
exports.postSignup = async (req, res) => {
    try {
        const { name, email, password } = req.body
        const existUser = await User.findOne({ email })

        if (existUser) {
            return res.status(400).send(`Invalid email or password`)
        }

        const hashedPassword = await bcrypt.hash(password, 10)

        const user = new User({ name, email, password: hashedPassword })
        await user.save()

        res.render('user/login')
    } catch (err) {
        console.log(`Server Error,${err}`)
    }
}

exports.getLogin = (req, res) => {
    res.render('user/login')
}
exports.postLogin = async (req, res) => {
    try {
        const { email, password } = req.body

        const user = await User.findOne({ email })
        if (!user) {
            return res.status(400).send(`Invalid email or password`)
        }

        const isMatch = await bcrypt.compare(password, user.password)
        if (!isMatch) {
            return res.status(400).send(`Invalid email or password`)
        }

        req.session.user={name:user._id, email:user.email, name:user.name}
        await req.session.save(err => {
            if (err) return res.status(500).send(`Session save failed`)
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