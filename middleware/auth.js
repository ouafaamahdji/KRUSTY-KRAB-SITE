const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
    const authHeader = req.headers["authorization"];
    console.log('auth middleware: Authorization header =', authHeader);
    const token = authHeader?.split(" ")[1];
    if (!token) {
        console.warn('auth middleware: no token provided');
        return res.status(401).json({ error: "Access denied" });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        console.log('auth middleware: token decoded =', decoded);
        req.user = decoded;
        next();
    } catch (err) {
        console.error('auth middleware: token verification failed', err && err.message);
        res.status(401).json({ error: "Invalid token" });
    }
};
