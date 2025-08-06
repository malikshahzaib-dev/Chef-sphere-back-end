import mongoose from "mongoose";

const recipeSchema = new mongoose.Schema({
    title: String,
    image: String,
    description: String,
    ingredients: [
        {
            name: String,
            unit: String,
            quantity: String
        }
    ],
    category: {
        type: String,
        enum: ["Desserts", "Shawarma", "Beef blugi", "Chicken", "Biryani"],
        required: true
    },
    cookTime: {
        type: String,
        required: true
    },
    personServing: {
        type: Number,
        required: true
    },
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    instructions:[]
});

const Recipe = mongoose.model("Recipe", recipeSchema);
export default Recipe;
