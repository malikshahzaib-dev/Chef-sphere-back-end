import express from "express";
import mongoose from "mongoose";
import connectDB from "./connectDB.js";
import userRouter from "./Routers/userRouter.js";
import recipeRouter from "./Routers/recipeRouter.js";
import reviewRouter from "./Routers/reviewRouter.js";
import dotenv from "dotenv"
import cors from 'cors'

dotenv.config()
const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors())
connectDB();

app.post("/", (req, res) => {
  console.log(req.body,'req body')
  res.send("Root route working");
});

app.use("/users", userRouter); 
app.use("/recipes",recipeRouter)
app.use("/reviews", reviewRouter)

app.listen(3000, () => {
  console.log("Server is online ");
});
