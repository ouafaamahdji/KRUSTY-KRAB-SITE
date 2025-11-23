const MenuItem = require("../models/menuItem");

exports.getAll = async (req, res) => {
    const items = await MenuItem.find();
    res.json(items);
};

exports.create = async (req, res) => {
    const { name, price, description } = req.body;
    const newItem = await MenuItem.create({ name, price, description });
    res.json(newItem);
};

exports.update = async (req, res) => {
    const item = await MenuItem.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(item);
};

exports.delete = async (req, res) => {
    await MenuItem.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
};

// Page web menu
exports.renderMenuPage = async (req, res) => {
    try {
        const items = await MenuItem.find();
        res.render("menu", { items }); // items dispo dans menu.ejs
    } catch (err) {
        console.log(err);
        res.send("Erreur lors de l'affichage du menu");
    }
};
