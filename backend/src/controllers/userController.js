import User from "../models/userModel.js";
import bcryptjs from "bcryptjs";

export const testUser = async (req, res) => {
  try {
    const test = "This is a test user";
    res.status(200).json(test);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const createUser = async (req, res) => {
  try {
    const { name, email, password, confirmPassword } = req.body;
    const existUser = await User.findOne({ email: email });

    if (existUser) {
      return res.status(200).json({
        message: "User already exists with this email",
        success: false,
        error: true,
      });
    }

    if (password != confirmPassword) {
      return res.status(200).json({
        message: "Confirm password is incorrect.",
        success: false,
        error: true,
      });
    }

    const salt = await bcryptjs.genSalt(10);
    const hashedPassword = await bcryptjs.hash(password, salt);

    const payLoad = {
      name: name,
      email: email,
      password: hashedPassword,
      role: "user",
      isActive: true,
    };
    const newUser = new User(payLoad);
    await newUser.save();
    res.status(201).json({
      message: "User created successfully",
      success: true,
      error: false,
      status: true,
      data: payLoad,
    });
  } catch (error) {
    res.status(400).json({ status: false, message: error.message });
  }
};

// Get all users
export const getUsers = async (req, res) => {
  try {
    const users = await User.find();
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get a user by ID
export const getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update a user by ID
export const updateUserById = async (req, res) => {
  try {
    const { name, email, password, role, isActive } = req.body;
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { name, email, password, role, isActive },
      { new: true, runValidators: true }
    );
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json(user);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Delete a user by ID
export const deleteUserById = async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json({ message: "User deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// user details
export const userDetails = async (req, res) => {
  try {
    const userId = req.userId;

    // Check if the user is authenticated
    if (!userId) {
      return res.status(200).json({
        message: "User not authenticated",
        error: true,
        success: false,
      });
    }

    // Fetch user details from the database, excluding the password field
    const userData = await User.findById(userId).select("-password");

    // Handle case when user is not found
    if (!userData) {
      return res.status(404).json({
        message: "User not found",
        error: true,
        success: false,
      });
    }

    // Send success response with user data
    return res.json({
      message: "User verified and data found",
      data: userData,
      error: false,
      success: true,
    });
  } catch (error) {
    // Handle unexpected errors
    console.error("Error fetching user details:", error);
    return res.status(500).json({
      message: "Internal server error",
      error: true,
      success: false,
    });
  }
};
