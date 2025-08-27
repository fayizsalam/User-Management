const mongoose = require('mongoose')

const connectdb = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log(`DB connected Succesfully`)
    } catch (err) {
        console.log(`DB connection failed`,err)
    }
}

module.exports=connectdb