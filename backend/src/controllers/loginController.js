import jwt from "jsonwebtoken";
import User from "../models/userModel.js";
import bcryptjs from "bcryptjs";

export const loginUser = async function loginUser(req, res) {
  try {
    const { email, password } = req.body;

    if (!email && !password) {
      return res.status(200).json({
        message: "Email and Password Required",
        error: true,
        success: false,
      });
    }

    const isUserExist = await User.findOne({ email: email });

    if (!isUserExist) {
      return res.status(200).json({
        message: "User does not exist",
        error: true,
        success: false,
      });
    }
    // bcrypt the password
    const isMatch = await bcryptjs.compare(password, isUserExist.password);
    if (!isMatch) {
      return res.status(200).json({
        message: "Password mismatch",
        error: true,
        success: false,
      });
    }

    // create Token
    const tokenData = {
      id: isUserExist._id,
      email: isUserExist.email,
    };

    const token = await jwt.sign(tokenData, process.env.TOKEN_SECRET_KEY, {
      expiresIn: "1d",
    });

    const cookieOptions = {
      httpOnly: true,
      secure: true,
      sameSite: "none",
    };

    return res.cookie("token", token, cookieOptions).json({
      message: "Login successful",
      success: true,
      error: false,
      token: token,
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message || error,
      error: true,
      success: false,
    });
  }
};

export const logoutUser = async function logoutUser(req, res) {
  try {
    const cookieOptions = {
      httpOnly: true,
      secure: true,
      sameSite: "none",
    };

    return res.cookie("token", "", cookieOptions).json({
      message: "Logout sucessfully",
      success: true,
      error: false,
      logout: true,
    }); 
  } catch (error) {
    return res.status(500).json({
      message: error.message || error,
      error: true,
      success: false,
      logout: false,
    });
  }
};
