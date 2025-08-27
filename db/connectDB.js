const mongoose = require('mongoose')

const connectdb = async () => {
    try {
        await mongoose.connect('mongodb://localhost//27107/userdb');
        console.log(`DB connected Succesfully`)
    } catch (err) {
        console.log(`DB connection failed`,err)
    }
}

module.exports=connectdb