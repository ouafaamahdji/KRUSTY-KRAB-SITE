const User = require("../models/User");
const jwt = require("jsonwebtoken");

exports.register = async (req, res) => {
    const { username, password } = req.body;
    try {
        console.log("Registering user:", username, password); // <-- ajoute ça
        const existingUser = await User.findOne({ username });
        if (existingUser) return res.status(400).json({ error: "User already exists" });

        const user = new User({ username, password });
        await user.save();

        const token = jwt.sign(
            { id: user._id, username: user.username },
            process.env.JWT_SECRET,
            { expiresIn: "2h" }
        );

        console.log("User created successfully:", user);
        res.json({ token });
    } catch (err) {
        console.log("Registration error:", err); // <-- ici on verra l’erreur exacte
        res.status(500).json({ error: "Registration failed" });
    }
};

exports.login = async (req, res) => {
    const { username, password } = req.body;

    try {
        const user = await User.findOne({ username });
        if (!user) return res.status(400).json({ error: "User not found" });

        const isMatch = await user.matchPassword(password);
        if (!isMatch) return res.status(400).json({ error: "Wrong password" });

        const token = jwt.sign(
            { id: user._id, username: user.username },
            process.env.JWT_SECRET,
            { expiresIn: "2h" }
        );

        res.json({ token });
    } catch (err) {
        console.log("Login error:", err);
        res.status(500).json({ error: "Login failed" });
    }
};
