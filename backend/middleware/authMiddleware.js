const jwt = require("jsonwebtoken");
const User = require("../models/User");

exports.protect = async (req, res, next) => {
  try {
    const auth = req.headers.authorization;
    if (!auth || !auth.startsWith("Bearer "))
      return res.status(401).json({ message: "Not authorized" });
    const token = auth.split(" ")[1];
    const payload = jwt.verify(
      token,
      process.env.JWT_ACCESS_SECRET || "access_secret"
    );
    const user = await User.findById(payload.id).select("-password");
    if (!user) return res.status(401).json({ message: "User not found" });
    req.user = { id: user._id, role: user.role };
    next();
  } catch (err) {
    next(err);
  }
};

exports.adminOnly = (req, res, next) => {
  if (req.user?.role !== "admin")
    return res.status(403).json({ message: "Forbidden" });
  next();
};
