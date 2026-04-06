// const express = require("express");
// const router = express.Router();
// const playlistController = require("../controllers/playlist.controller");
// const { authenticate } = require("../middlewares/auth.middleware");
// const roleMiddleware = require("../middlewares/role.middleware");


// router.post(
//   "/",
//   authenticate,
//   roleMiddleware.isUser,
//   playlistController.createPlaylist
// );


// router.post(
//   "/add-track",
//   authenticate,
//   roleMiddleware.isUser,
//   playlistController.addTrackToPlaylist
// );


// router.get(
//   "/my-playlists",
//   authenticate,
//   roleMiddleware.isUser,
//   playlistController.getUserPlaylists
// );

// router.get(
//   "/:playlistId",
//   authenticate,
//   roleMiddleware.isUser,
//   playlistController.getPlaylistById
// );

// module.exports = router;