// const express = require("express");
// const multer = require("multer");

// const musicController = require("../controllers/music.controller");
// const interactionController = require("../controllers/interaction.controller");
// const { authenticate } = require("../middlewares/auth.middleware");
// const { isUser, isArtist } = require("../middlewares/role.middleware"); // cleaner destructure

// const router = express.Router();
// const upload = multer({ storage: multer.memoryStorage() });


// router.get("/", authenticate, isUser, musicController.getAllMusic);

// router.get("/my-musics", authenticate, isArtist, musicController.getArtistMusics);
// router.post("/", authenticate, isArtist, upload.fields([
//   { name: "music", maxCount: 1 },
//   { name: "thumbnail", maxCount: 1 }
// ]), musicController.createMusic);

// router.get("/:musicId", authenticate, isUser, musicController.getMusicById);
// router.post("/:musicId/like", authenticate, isUser, interactionController.toggleLike);
// router.post("/:musicId/play", authenticate, isUser, interactionController.incrementPlay);
// router.patch("/:musicId", authenticate, isArtist, upload.single("music"), musicController.updateMusic);
// router.delete("/:musicId", authenticate, isArtist, musicController.deleteMusic);

// module.exports = router;