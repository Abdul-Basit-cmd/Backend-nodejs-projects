const mongoose = require("mongoose");
const userModel = require("../models/user.model");
const { uploadFile } = require("../services/storage.service");
const JWT = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

async function registerUser(req, res) {
  try {
    const { username, email, password } = req.body;

    const isUserAlreadyExists = await userModel.findOne({
      $or: [{ username }, { email }],
    });

    if (isUserAlreadyExists) {
      return res.status(409).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await userModel.create({
      username,
      email,
      password: hashedPassword,
      role: "user",
    });

    const token = JWT.sign(
      {
        id: user._id,
        role: user.role,
      },
      process.env.JWT_SECRET,
      { expiresIn: "7d" },
    );

    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    res.status(201).json({
      message: "User created successfully",
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
      },
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
}

async function loginUser(req, res) {
  try {
    const { username, email, password } = req.body;

    if (!username && !email) {
      return res.status(400).json({
        message: "Username or email required",
      });
    }

    const user = await userModel.findOne({
      $or: [{ username }, { email }],
    });

    if (!user) {
      return res.status(401).json({
        message: "Invalid credentials",
      });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return res.status(401).json({
        message: "Invalid credentials",
      });
    }

    const token = JWT.sign(
      {
        id: user._id,
        role: user.role,
      },
      process.env.JWT_SECRET,
      { expiresIn: "7d" },
    );

    res.cookie("token", token, {
      httpOnly: true,
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    res.status(200).json({
      message: "Login successful",
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
}

async function getAllUsers(req, res) {
  try {
    const users = await userModel.find().select("-password");

    res.status(200).json({
      message: "Users fetched successfully",
      users,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
}

async function getUserById(req, res) {
  try {
    const { userId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({ message: "Invalid user ID" });
    }

    const user = await userModel.findById(userId).select("-password");

    if (!user) return res.status(404).json({ message: "User not found" });

    res.status(200).json({
      message: "User fetched successfully",
      user,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
}

async function logoutUser(req, res) {
  res.clearCookie("token");
  res.status(200).json({
    message: "user logged out successfully",
  });
}

async function uploadAvatar(req, res) {
  try {
    const file = req.file;

    if (!file) {
      return res.status(400).json({ message: "Avatar image is required" });
    }

    const result = await uploadFile(file.buffer.toString("base64"));

    const user = await userModel.findByIdAndUpdate(
      req.user.id,
      { avatar: result.url },
      { new: true },
    );

    res.status(200).json({
      message: "Avatar uploaded successfully",
      avatar: user.avatar,
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Failed to upload avatar", error: error.message });
  }
}

async function updateUser(req, res) {
  try {
    const { userId } = req.params;
    const { username, email } = req.body;

    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({ message: "Invalid user ID" });
    }

    
    if (req.user.id !== userId && req.user.role !== "admin") {
      return res.status(403).json({ message: "Unauthorized" });
    }

    
    if (req.body.role && req.user.role !== "admin") {
      return res.status(403).json({ message: "Only admins can change roles" });
    }

    
    const targetUser = await userModel.findById(userId);
    if (!targetUser) return res.status(404).json({ message: "User not found" });

    if (targetUser.role === "admin" && req.user.id !== userId) {
      return res
        .status(403)
        .json({ message: "Admins can only be updated by themselves" });
    }

    const updates = {};
    if (username) updates.username = username;
    if (email) updates.email = email;

    if (req.user.role === "admin" && req.body.role) {
      const validRoles = ["user", "artist"]; 
      if (!validRoles.includes(req.body.role)) {
        return res
          .status(400)
          .json({ message: "Invalid role. Can only set user or artist" });
      }
      updates.role = req.body.role;
    }

    const user = await userModel
      .findByIdAndUpdate(userId, updates, { new: true })
      .select("-password");

    res.status(200).json({ message: "User updated successfully", user });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
}

async function deleteUser(req, res) {
  try {
    const { userId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({ message: "Invalid user ID" });
    }

    const targetUser = await userModel.findById(userId);
    if (!targetUser) return res.status(404).json({ message: "User not found" });

    const isAdmin = req.user.role === "admin";
    const isSelf = req.user.id === userId;

    if (targetUser.role === "admin") {
      return res
        .status(403)
        .json({ message: "Admin accounts cannot be deleted" });
    }

    
    if (!isSelf && !isAdmin) {
      return res
        .status(403)
        .json({ message: "You can only delete your own account" });
    }

    await userModel.findByIdAndDelete(userId);

    
    if (isSelf) res.clearCookie("token");

    res.status(200).json({ message: "Account deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
}

module.exports = {
  registerUser,
  loginUser,
  logoutUser,
  uploadAvatar,
  updateUser,
  deleteUser,
  getAllUsers,
  getUserById,
};
