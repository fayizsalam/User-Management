const express=require('express')
require('dotenv').config()
const path=require('path')
const session=require('express-session')
const nocache=require('nocache')
require('connect-mongo')
const userRoutes = require('./routes/userRoutes');
const adminRoutes = require('./routes/adminRoutes');
const dbconnect=require('./db/connectDB')
const MongoStore = require('connect-mongo')

const app=express()
dbconnect()


//EJS settings
app.set('view engine','ejs')
app.set('views',path.join(__dirname,'views'))


//Middleware
app.use(express.urlencoded({extended:true}))
app.use(express.json())
app.use(express.static(path.join(__dirname,'public')))


//Session & nocache
app.use(nocache())
app.use(session({
    secret:process.env.SESSION_SECRET,
    resave:false,
    saveUninitialized:true,
    store:MongoStore.create({
        mongoUrl:'mongodb://localhost:27017/userDB',
        collectionName:'sessions'
    }),
    cookie:{
        maxAge:1000*60*60*24
    }
}))


//Routes
app.use('/',userRoutes)
app.use('/admin',adminRoutes)



const PORT=process.env.PORT||6002
app.listen(PORT,()=>console.log(`Server Started: ${PORT}`))