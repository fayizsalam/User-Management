const express=require('express')
require('dotenv').config()
const path=require('path')
const routes=require('./routes/auth')
const dbconnect=require('./db/connectDB')

const app=express()
dbconnect()

//EJS settings
app.set('view engine','ejs')
app.set('views',path.join(__dirname,'views'))

//Middleware
app.use(express.urlencoded({extended:true}))
app.use(express.json())


//Routes
app.use('/',routes)

const PORT=process.env.PORT||6002
app.listen(PORT,()=>console.log(`Server Started: ${PORT}`))