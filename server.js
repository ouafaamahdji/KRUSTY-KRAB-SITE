const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");

dotenv.config();

const authRoutes = require("./routes/authRoutes");
const menuRoutes = require("./routes/menuRoutes");

const app = express();

app.use(express.json());
app.use(cors());
app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));

// API
app.use("/api/auth", authRoutes);
app.use("/api/menu", menuRoutes);

// PAGES
app.get("/", (req, res) => res.render("index"));
app.get("/menu", require("./controllers/menuController").renderMenuPage);

// login UI
app.get("/login", (req, res) => res.render("login"));
app.get("/register", (req, res) => res.render("register"));

// add item UI (protected)
const auth = require("./middleware/auth");

app.get("/menu/add", (req, res) => res.render("addMenuItem"));

// Page modification (protégée)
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

const PORT = process.env.PORT || 3000;

mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log("MongoDB connected");
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
})
.catch(err => console.log(err));
