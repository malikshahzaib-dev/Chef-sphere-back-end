import mongoose from "mongoose";
import expres from "express"
import Review from "../models/reviewModel.js";
import authMiddleware from "../middleWare/authMiddleWare.js";
import Recipe from "../models/recipeModel.js";
import recipeRouter from "./recipeRouter.js";
const reviewRouter = expres.Router()

reviewRouter.get("/", async (req, res) => {
    const reviews = await Review.find()
    res.send(reviews)

})
reviewRouter.get("/:id",async(req,res) =>{
    const id = req.params.id
    const foundReview = await Review.findById(id)
    if(!foundReview){
        res.send("review not found")
    }
    res.send(foundReview)
})
reviewRouter.get("/recipes/:id",async(req,res) =>{
    const recipeId =req.params.recipeId
    const foundReviews = await Review.find({recipe:recipeId})
    if(!foundReviews){
        res.send("reviews not found")
    }
    res.send(foundReviews)
})


reviewRouter.post("/", authMiddleware, async (req, res) => {
    const data = req.body
    const userId = req.user.id
    const recipeId = data.recipeId

    const foundRecipe = await Recipe.findById(recipeId)
    if(!foundRecipe){
        res.send("recipe not found ")
        
    }  
    const createdReview = await Review.create({
        ...data,
        user: userId,
        recipe: foundRecipe
    })
    if (!createdReview) {
        return res.send("review creation failed")
    }
    res.send(createdReview)
})
reviewRouter.patch("/:id", authMiddleware, async (req, res) => {
    const id = req.params.id
    const data = req.body
    const foundReview = await Review.findById(id)
    if (!foundReview) {
        res.send("review not found")
    }
    const updatedReview = await Review.findByIdAndUpdate(id, data, { returnDocument: "after" })
    res.send(updatedReview)
})
reviewRouter.delete("/:id", authMiddleware, async (req, res) => {
    const id = req.params.id
    const deletedReview = await Review.findByIdAndDelete(id)
    if (!deletedReview) {
        res.send("review not found")
    }
    res.send(deletedReview)

})



export default reviewRouter