import express from "express";
import mongoose from "mongoose";
import Recipe from "../models/recipeModel.js";
import authMiddleware from "../middleWare/authMiddleWare.js";
import User from "../Models/userModel.js";

const recipeRouter = express.Router()

recipeRouter.get("/", async (req, res) => {
    const createdBy = req.query.createdBy;
    console.log(createdBy,"createdBy")
    if (createdBy) {
        const foundRecipes = await Recipe.find({
            createdBy: createdBy
        }).populate('createdBy').exec()
        res.send(foundRecipes)
    }
    const foundRecipes = await Recipe.find().populate('createdBy').exec()

    res.send(foundRecipes)
})



recipeRouter.get("/:id", async (req, res) => {
    const id = req.params.id
    const foundedRecipes = await Recipe.findById(id)
    if (!foundedRecipes) {
        res.send("recipes not found")
    }
    res.send(foundedRecipes)
})





recipeRouter.post("/", authMiddleware, async (req, res) => {

    const data = req.body
    const userId = req.user._id
    console.log(userId, 'userId')
    const foundUser = await User.findById(userId)
    if (!foundUser) {
        res.send({
            message: "User not found"
        })
    }

    const createdRecipe = await Recipe.create({
        ...data,
        createdBy: foundUser,

    })
    if (!createdRecipe) {
        return res.send("creation recipe failed")
    }
    res.send(createdRecipe)

})





recipeRouter.patch("/:id", authMiddleware, async (req, res) => {
    const id = req.params.id
    const data = req.body
    console.log(data, "data")

    const foundRecipe = await Recipe.findById(id)
    if (!foundRecipe) {
        return res.send("recipe not found")
    } 
    console.log(foundRecipe, "found recepie")
    const updatedRecipe = await Recipe.findByIdAndUpdate(id, data, { returnDocument: "after" })
    console.log(updatedRecipe, "updated recepie")

    res.send(updatedRecipe)
})
recipeRouter.delete("/:id", authMiddleware, async (req, res) => {
    const id = req.params.id
    const deletedRecipe = await Recipe.findByIdAndDelete(id)
    res.send(deletedRecipe)
})



export default recipeRouter