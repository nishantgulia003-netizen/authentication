require("dotenv").config();
const express = require("express");
const connectDb = require("./DB/db");
const authrouters = require("./routes/auth.routes");
const cookieParser = require("cookie-parser");
const postRouters = require("./routes/post.routes");

const app = express();
connectDb();

app.use(express.json());
app.use(cookieParser());

app.use("/api/auth", authrouters);
app.use("/api/auth", postRouters);
module.exports = app;
