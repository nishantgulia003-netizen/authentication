const express = require("express");
const userModel = require("../Model/model");
const Post = require("../Model/post.model");
const jwt = require("jsonwebtoken");
const router = express.Router();

router.post("/create", async (req, res) => {
  const token = req.body.token || (req.cookies && req.cookies.Token) || (req.headers.authorization && req.headers.authorization.split(" ")[1]);
  const { title, content } = req.body;

    if(!token){
        return res.status(401).json({
            message: "Unauthorized"
        })
    }

    if (!title || !content) {
        return res.status(400).json({ message: "Title and content are required" });
    }
    try{
        const decoded = jwt.verify(token ,process.env.JWT_SCREATE)
        const user = await userModel.findOne({
            _id: decoded.id
        })

        const post = await Post.create({
            title,
            content,
            author: user._id

        })
        res.status(201).json({
            message:"Post created successfully ",
            post
        })


        console.log(user);

    }
    catch(err){
        res.status(401).json({
            message: "Token is invalid"
        })
    }
})

module.exports = router;