const express = require("express");
const multer = require("multer");
const authController = require("../controllers/auth.controller");
const { authenticate } = require("../middlewares/auth.middleware");
const { isAdmin } = require("../middlewares/role.middleware");

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });


router.get("/", authenticate, isAdmin, authController.getAllUsers);

router.get("/:userId", authenticate, authController.getUserById);

router.post("/register", authController.registerUser);
router.post("/login", authController.loginUser);


router.post("/logout", authenticate, authController.logoutUser);
router.patch("/avatar", authenticate, upload.single("avatar"), authController.uploadAvatar);

router.patch("/:userId", authenticate, authController.updateUser);
router.delete("/:userId", authenticate, authController.deleteUser);

module.exports = router;