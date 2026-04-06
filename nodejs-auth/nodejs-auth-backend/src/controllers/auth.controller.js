import userModel from "../models/user.model.js";
import bcrypt from "bcryptjs";
import validator from "validator";
import jwt from "jsonwebtoken";
import config from "../config/config.js";
import sessionModel from "../models/session.model.js";

/**
 * POST /api/auth/register
 * Registers a new user with the provided username, email, and password.
 */
export async function register(req, res) {
  try {
    const username = req.body.username?.trim();
    const email = req.body.email?.trim();
    const password = req.body.password?.trim();

    // Validate the request body
    // if either username, email, password are empty return with error message
    if (!username || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // if email format is incorrect return with error
    if (!validator.isEmail(email)) {
      return res.status(400).json({ message: "Invalid email format" });
    }

    // if password length is less than 6 return with error message
    if (
      !validator.isStrongPassword(password, {
        minLength: 8,
        minNumbers: 1,
        minSymbols: 1,
      })
    ) {
      return res.status(400).json({ message: "Password is too weak" });
    }

    // Check if the user already exists
    const isUserExist = await userModel.findOne({
      $or: [{ username }, { email }],
    });

    // If the user exists, return an error response
    if (isUserExist) {
      return res
        .status(400)
        .json({ message: "Username or email already exists" });
    }

    // Create a new user
    const newUser = await userModel.create({
      username,
      email,
      password,
    });

    // Prepare the user data to be returned in the response (excluding the password)
    const userResponse = {
      _id: newUser._id,
      username: newUser.username,
      email: newUser.email,
    };

    // Return a success response with the new user data
    res.status(201).json({
      message: "User registered succesfully",
      user: userResponse,
    });
  } catch (error) {
    // Handle any errors that occur during registration
    res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
  }
}

/**
 * POST /api/auth/login
 * Logs in a user with the provided email and password.
 */
export async function login(req, res) {
  try {
    const email = req.body.email?.trim();
    const password = req.body.password?.trim();

    // Validate the request body
    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Email and password are required" });
    }

    // Validate the email format
    if (!validator.isEmail(email)) {
      return res.status(400).json({ message: "Invalid email format" });
    }

    // Find the user by email
    const user = await userModel.findOne({ email: email }).select("+password");

    // If the user is not found, return an error response
    if (!user) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    // Compare the provided password with the stored hashed password
    const isPasswordValid = await bcrypt.compare(password, user.password);

    // If the password is invalid, return an error response
    if (!isPasswordValid) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    // Store the hashed refresh token in the database
    const session = await sessionModel.create({
      userId: user._id,
      hashedRefreshToken: "placeholder", // This will be updated after generating the refresh token
      ip: req.ip,
      userAgent: req.headers["user-agent"],
    });

    // Generate a refresh token (JWT) and hash it before storing in the database
    const refreshToken = jwt.sign({ userId: user._id, sessionId: session._id }, config.JWT_SECRET, {
    expiresIn: "7d",
    });

    const salt = await bcrypt.genSalt(10);
    const hashedRefreshToken = await bcrypt.hash(refreshToken, salt);

    session.hashedRefreshToken = hashedRefreshToken;
    await session.save();

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    // Generate an access token (JWT) and return it in the response body
    const accessToken = jwt.sign(
      {
        userId: user._id,
        sessionId: session._id,
      },
      config.JWT_SECRET,
      { expiresIn: "15m" },
    );

    // Prepare the user data to be returned in the response (excluding the password)
    const userResponse = {
      _id: user._id,
      username: user.username,
      email: user.email,
      accessToken: accessToken,
    };

    // If the login is successful, return a success response with the user data
    res.status(200).json({ message: "Login successful", user: userResponse });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
  }
}

/**
 * GET /api/auth/refresh-token
 * Refreshes the access token using the refresh token stored in the HTTP-only cookie.
 */
export async function refreshToken(req, res) {
  try {
    // Get the refresh token from the HTTP-only cookie
    const refreshToken = req.cookies.refreshToken;

    // If the refresh token is missing, return an error response
    if (!refreshToken) {
      return res.status(401).json({ message: "Refresh token is missing" });
    }

    // Verify the refresh token and find the corresponding session in the database
    const decoded = jwt.verify(refreshToken, config.JWT_SECRET);
    const session = await sessionModel.findById(decoded.sessionId);

    // If the session is not found or has been revoked, return an error response
    if (!session || session.revoked) {
      return res.status(401).json({ message: "Invalid refresh token" });
    }

    // Compare the provided refresh token with the hashed refresh token stored in the database
    const isRefreshTokenValid = await bcrypt.compare(
      refreshToken,
      session.hashedRefreshToken,
    );

    // If the refresh token is invalid, return an error response
    if (!isRefreshTokenValid) {
      return res.status(401).json({ message: "Invalid refresh token" });
    }

    // If the refresh token is valid, generate a new access token and a new refresh token
    const accessToken = jwt.sign(
      {
        userId: decoded.userId,
        sessionId: session._id,
      },
      config.JWT_SECRET,
      { expiresIn: "15m" },
    );

    // Generate a new refresh token
    const newRefreshToken = jwt.sign(
      { userId: decoded.userId, sessionId: session._id },
      config.JWT_SECRET,
      { expiresIn: "7d" },
    );

    // Hash the new refresh token and update the session in the database
    const salt = await bcrypt.genSalt(10);
    const newHashedRefreshToken = await bcrypt.hash(newRefreshToken, salt);

    // Update the session with the new hashed refresh token
    session.hashedRefreshToken = newHashedRefreshToken;
    await session.save();

    // Set the new refresh token in an HTTP-only cookie
    res.cookie("refreshToken", newRefreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    res
      .status(200)
      .json({
        message: "Tokens refreshed successfully",
        accessToken: accessToken,
      });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
  }
}

/**
 * GET /api/auth/profile
 * Retrieves the profile information of the currently authenticated user.
 * The access token (JWT) must be provided in the Authorization header as a Bearer token.
 */
export async function getMe(req, res) {
  try {
    const user = await userModel.findById(req.user.userId).select("-password");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({ message: "User found", user });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
  }
}

/**
 * GET /api/auth/sessions
 * Retrieves all active sessions for the currently authenticated user.
 * The access token (JWT) must be provided in the Authorization header as a Bearer token.
 */
export async function getUserSessions(req, res) {
  try {
    const sessions = await sessionModel
      .find({ userId: req.user.userId, revoked: false })
      .sort({ createdAt: -1 });
    res
      .status(200)
      .json({ message: "User sessions retrieved successfully", sessions });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
  }
}

// POST /api/auth/logout
export async function logout(req, res) {
  try {
    const refreshToken = req.cookies.refreshToken;

    // Agar cookie me token nahi hai
    if (!refreshToken) {
      return res.status(400).json({ message: "Refresh token not found" });
    }

    // JWT verify karke userId nikal lo
    const decoded = jwt.verify(refreshToken, config.JWT_SECRET);

    // DB me session find karo aur revoke kar do
    const session = await sessionModel.findById(decoded.sessionId);

    if (session) {
      session.revoked = true;
      await session.save();
    }

    // Browser se cookie remove kar do
    res.clearCookie("refreshToken", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
    });

    res.status(200).json({ message: "Logout successful" });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
  }
}
