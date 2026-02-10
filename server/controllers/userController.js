const User = require("../models/User");
const bcrypt = require("bcryptjs");


// ✅ GET PROFILE
exports.getProfile = async (req, res, next) => {
 try {
   const user = await User.findById(req.userId).select("-password");

   if (!user) {
     return res.status(404).json({ message: "User not found" });
   }

   res.json(user);

 } catch (error) {
   next(error);
 }
};


// ✅ UPDATE PROFILE (SECURE)
exports.updateProfile = async (req, res, next) => {
 try {
   const user = await User.findById(req.userId);

   if (!user) {
     return res.status(404).json({ message: "User not found" });
   }

   // Allow only safe fields
   user.name = req.body.name || user.name;
   user.email = req.body.email || user.email;

   // Secure password update
   if (req.body.password) {
     user.password = await bcrypt.hash(req.body.password, 10);
   }

   const updatedUser = await user.save();

   res.json({
     id: updatedUser._id,
     name: updatedUser.name,
     email: updatedUser.email
   });

 } catch (error) {
   next(error);
 }
};
