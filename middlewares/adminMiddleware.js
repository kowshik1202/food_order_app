const adminMiddleware = (req, res, next) => {
    if (!req.user || req.user.role !== "admin") {
        return res.status(403).send({
            status: false,
            message: "Admin access denied"
        });
    }
    next();
};

module.exports = { adminMiddleware }; // ✅ MUST be object
