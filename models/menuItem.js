const mongoose = require("mongoose");

const menuItemSchema = new mongoose.Schema({
    name: { type: String, required: true },
    price: { type: Number, required: true },
    description: { type: String }
});

// ⚠️ Vérifie si le modèle existe déjà avant de le créer
module.exports = mongoose.models.MenuItem || mongoose.model("MenuItem", menuItemSchema);
