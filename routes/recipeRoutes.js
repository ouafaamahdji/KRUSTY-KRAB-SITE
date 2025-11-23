const express = require("express");
const router = express.Router();
const recipeController = require("../controllers/recipeController");
const auth = require("../middleware/auth");

// CRUD routes for recipes
router.get("/", recipeController.getAll);           // anyone can view
router.get("/:id", recipeController.getById);      // anyone can view

router.post("/", auth, recipeController.create);   // protected
router.patch("/:id", auth, recipeController.update); // protected
router.delete("/:id", auth, recipeController.delete); // protected

module.exports = router;
