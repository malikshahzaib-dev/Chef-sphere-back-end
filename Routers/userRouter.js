import express from "express";
import mongoose from "mongoose";
import User from "../Models/userModel.js";
import md5 from "md5";
import jwt from "jsonwebtoken";

const userRouter = express.Router();



userRouter.get("/", async (req, res) => {
  const foundUsers = await User.find();
  res.send(foundUsers);
});

userRouter.post("/signup", async (req, res) => {
  const { fullName, email, password } = req.body;
  
  if(!fullName || !email || !password){
    alert("all fields are required")
  }

  const foundUser = await User.findOne({ email });
  if (foundUser) {
    return res.send({
      message:"User already exists"
    });
  }

  const passwordHash = md5(password);
  const createdUser = await User.create({
    fullName,
    email,
    password: passwordHash,
  });

  const token = jwt.sign({ userId: createdUser._id }, process.env.JWT_SECRET, {
    expiresIn: "1h",
  });

  res.send({ message: "signup successful", token, user: createdUser });
});



userRouter.post("/login", async (req, res) => {
  const {fullName, email, password } = req.body;

  if(!email || !password){
    alert("something went wrong")
  }

  const user = await User.findOne({ email });
    console.log(user,"foundUser")

  if (!user) {
    return res.send("Invalid credentials");
  }

  const passwordHash = md5(password);
  const foundUser = await User.findOne({ email, password: passwordHash });

  if (!foundUser) {

    return res.send("Invalid credentials");
  }

  const token = jwt.sign({ userId: foundUser._id }, process.env.JWT_SECRET, {
    expiresIn: "1h"
  })

  res.send({ message: "Login successful", token, foundUser });
});

userRouter.get("/:id", async (req, res) => {
  const id = req.params.id;
  const foundUser = await User.findById(id);
  if (!foundUser) {
    return res.send("User not found");
  }
  res.send(foundUser);
});



userRouter.patch("/:id", async (req, res) => {
  const id = req.params.id;
  const data = req.body;
  const foundUser = await User.findById(id);
  if (!foundUser) {
    return res.send("User not found");
  }
  const updatedUser = await User.findByIdAndUpdate(id, data, { returnDocument: "after" });
  res.send(updatedUser);
});



userRouter.delete("/:id", async (req, res) => {
  const id = req.params.id;
  const deletedUser = await User.findByIdAndDelete(id);
  if (!deletedUser) {
    return res.send("User not found");
  }
  res.send(deletedUser);
});






export default userRouter;
