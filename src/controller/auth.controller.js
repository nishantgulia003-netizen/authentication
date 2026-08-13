const userModel = require("../Model/model");
const jwt = require("jsonwebtoken");

async function createUser(req,res){
    const {username , email , password } = req.body;

    const isUserAlreadyExist = await userModel.findOne({email});

    if(isUserAlreadyExist){
        res.status(409).json({
            message: "User already exists "
        })
    }

    
    const user = await userModel.create({
        username,email,password
    })

    const token = jwt.sign({
        id:user._id
    }, process.env.JWT_SCREATE)

    res.cookie("Token",token);

    res.status(201).json({
        message:"User is created successfully ",
        user
    })

    
} 

module.exports = {createUser} ;
