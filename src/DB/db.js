const mongoose = require("mongoose");

async function connectDb(){
    try{
    await mongoose.connect(process.env.MONGO_STRING);

    console.log("Database is connected");

    }
    catch (err){
        console.error("Database connection error:", err);
        process.exit(1);
    }
}

module.exports = connectDb;