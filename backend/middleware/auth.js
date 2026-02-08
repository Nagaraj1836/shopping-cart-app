const jwt = require("jsonwebtoken");
const User = require("../models/User");

module.exports = async (req, res, next) => {
  try {
    const token = req.header("Authorization");
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findOne({ _id: decoded._id, token });

    if (!user) throw new Error();

    req.user = user;
    next();
  } catch {
    res.status(401).send("Unauthorized");
  }
};
