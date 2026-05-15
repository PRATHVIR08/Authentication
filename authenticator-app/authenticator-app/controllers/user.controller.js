import User from "../models/user.model.js";

// GET ALL USERS (Admin only)
export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password"); // exclude password

    res.json(users);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};