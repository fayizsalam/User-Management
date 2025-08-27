const express=require('express')
require('dotenv').config()
const routes=require('./routes/auth')
const path=require('path')
const app=express()

//EJS settings
app.set('view engine','ejs')
app.set('views',path.join(__dirname,'views'))



//Routes
app.use('/',routes)

const PORT=process.env.PORT||6002
app.listen(PORT,()=>console.log(`Server Started: ${PORT}`))