// const express = require("express");
// const albumController = require("../controllers/album.controller");
// const { authenticate } = require("../middlewares/auth.middleware");
// const roleMiddleware = require("../middlewares/role.middleware");
// const multer = require('multer');

// const router = express.Router();
// const upload = multer({ storage: multer.memoryStorage() });


// /*
// USER ROUTES
// */
// router.get("/", authenticate, roleMiddleware.isUser, albumController.getAllAlbums); 
// router.get("/:albumId", authenticate, roleMiddleware.isUser, albumController.getAlbumById); 

// /*
// ARTIST ROUTES
// */
// router.post("/", authenticate, roleMiddleware.isArtist,upload.single("cover"), albumController.createAlbum); 
// router.get("/my-albums", authenticate, roleMiddleware.isArtist, albumController.getArtistAlbums); 
// router.patch("/:albumId", authenticate, roleMiddleware.isArtist, albumController.updateAlbum); 
// router.delete("/:albumId", authenticate, roleMiddleware.isArtist, albumController.deleteAlbum); 

// module.exports = router;