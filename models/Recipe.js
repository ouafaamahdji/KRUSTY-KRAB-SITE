const mongoose = require("mongoose");

const recipeSchema = new mongoose.Schema({
    name: { type: String, required: true },
    ingredients: { type: [String], required: true },
    steps: { type: [String], required: true },
    price: { type: Number }
});

module.exports = mongoose.model("Recipe", recipeSchema);
