const jwt = require("jsonwebtoken");

const generateToken = (id) => {
 return jwt.sign(
   { id }, // ⭐ MUST BE id
   process.env.JWT_SECRET,
   { expiresIn: "7d" }
 );
};

module.exports = generateToken;
