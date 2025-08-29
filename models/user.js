const mongoose  = require("mongoose");

const userSchema=mongoose.Schema({
    name:{type:String,require:true},
    email:{type:String,require:true,unique:true},
    password:{type:String,required:true},
    role:{type:String,enum:['user','admin'],default:'user'}
})

module.exports=mongoose.model('User',userSchema)