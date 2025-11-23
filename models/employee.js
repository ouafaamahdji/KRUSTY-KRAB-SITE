const mongoose = require("mongoose");

const EmployeeSchema = new mongoose.Schema({
    name: { type: String, required: true },
    position: String,
    salary: Number
});

module.exports = mongoose.model("Employee", EmployeeSchema);
