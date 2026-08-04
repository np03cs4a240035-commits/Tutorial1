import * as AuthModel from "../models/authModel.js";
import { generateToken } from "../utils/auth.js";
import User from "../../data/user.js";

const cookieOptions = {
  httpOnly: true,
  maxAge: 7 * 24 * 60 * 60 * 1000,
  sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
  secure: process.env.NODE_ENV === "production",
};

export const registerUser = async (req, res) => {
  try {
    const user = await AuthModel.register(req.body);

    const token = generateToken(user);

    res.cookie("jwt-token", token, cookieOptions);

    return res.status(201).json({
      message: "User registered successfully",
      data: {
        _id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    console.error(error);
    return res.status(400).json({
      message: error.message,
    });
  }
};

export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await AuthModel.login(email, password);

    if (!user) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    const token = generateToken(user);

    res.cookie("jwt-token", token, cookieOptions);

    return res.status(200).json({
      message: "Login successful",
      data: {
        _id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: error.message,
    });
  }
};

export const getCurrentUser = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select("-password");

    if (!user) {
      return res.status(404).json({
        error: "User not found",
      });
    }

    return res.status(200).json({
      data: user,
    });
  } catch (error) {
    return res.status(500).json({
      error: error.message,
    });
  }
};

export const logoutUser = (req, res) => {
  res.clearCookie("jwt-token", cookieOptions);

  return res.status(200).json({
    message: "Logged out successfully",
  });
};