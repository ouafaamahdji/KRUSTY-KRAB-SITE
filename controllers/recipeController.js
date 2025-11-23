const Recipe = require("../models/Recipe");

exports.getAll = async (req, res) => {
    try {
        const recipes = await Recipe.find();
        res.json(recipes);
    } catch (err) {
        res.status(500).json({ error: "Server error" });
    }
};

exports.getById = async (req, res) => {
    try {
        const recipe = await Recipe.findById(req.params.id);
        if (!recipe) return res.status(404).json({ error: "Not found" });
        res.json(recipe);
    } catch (err) {
        res.status(500).json({ error: "Server error" });
    }
};

exports.create = async (req, res) => {
    try {
        const newRecipe = await Recipe.create(req.body);
        res.status(201).json(newRecipe);
    } catch (err) {
        res.status(400).json({ error: "Bad request" });
    }
};

exports.update = async (req, res) => {
    try {
        const updated = await Recipe.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(updated);
    } catch (err) {
        res.status(400).json({ error: "Bad request" });
    }
};

exports.delete = async (req, res) => {
    try {
        await Recipe.findByIdAndDelete(req.params.id);
        res.json({ message: "Recipe deleted" });
    } catch (err) {
        res.status(500).json({ error: "Server error" });
    }
};
