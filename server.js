const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");

dotenv.config();

const authRoutes = require("./routes/authRoutes");
const menuRoutes = require("./routes/menuRoutes");
const recipeRoutes = require("./routes/recipeRoutes");

const auth = require("./middleware/auth");

const app = express();

app.use(express.json());
app.use(cors());
app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));

// API routes
app.use("/api/auth", authRoutes);
app.use("/api/menu", menuRoutes);
app.use("/api/recipes", auth, recipeRoutes); // protéger les API avec JWT

// Pages
app.get("/", (req, res) => res.render("index"));
app.get("/menu", require("./controllers/menuController").renderMenuPage);

// login/register pages
app.get("/login", (req, res) => res.render("login"));
app.get("/register", (req, res) => res.render("register"));

// add/edit menu items
app.get("/menu/add", (req, res) => res.render("addMenuItem"));
app.get("/menu/edit/:id", async (req, res) => {
    const MenuItem = require("./models/menuItem");
    try {
        const item = await MenuItem.findById(req.params.id);
        if (!item) return res.send("Plat non trouvé");
        res.render("editMenuItem", { item });
    } catch (err) {
        res.send("Erreur lors du chargement du plat");
    }
});

// Recipes pages
// Render the recipes page without server-side auth so the client can show the login form
// and then call the protected API endpoints with a JWT. API routes remain protected.
app.get("/recipes", (req, res) => {
    res.render("recipes");
});

app.get("/recipes/add", (req, res) => res.render("addRecipe"));
app.get("/recipes/edit/:id", async (req, res) => {
    const Recipe = require("./models/Recipe");
    const recipe = await Recipe.findById(req.params.id);
    res.render("editRecipe", { recipe });
});

const PORT = process.env.PORT || 3000;
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB connected");
        app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
    })
    .catch(err => console.log(err));
