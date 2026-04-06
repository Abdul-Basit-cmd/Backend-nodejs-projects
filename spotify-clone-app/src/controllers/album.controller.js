// const albumModel = require("../models/album.model");
// const mongoose = require("mongoose");
// const { uploadFile } = require("../services/storage.service");

// async function createAlbum(req, res) {
//   try {
//     const { title, music } = req.body;
//     const file = req.file; 

//     if (!title) {
//       return res.status(400).json({ message: "Album title is required" });
//     }

//     let coverUrl = "https://via.placeholder.com/300";
//     if (file) {
      
//       const result = await uploadFile(file.buffer.toString("base64"));
//       coverUrl = result.url;
//     }

//     const musicIds = Array.isArray(music) ? music : JSON.parse(music);

//     const album = await albumModel.create({
//       title,
//       artist: req.user.id,
//       musics: musicIds,
//       cover: coverUrl,
//     });

//     res.status(201).json({
//       message: "Album created successfully with cover",
//       album,
//     });
//   } catch (error) {
//     res.status(500).json({ message: "Failed to create album", error: error.message });
//   }
// }

// async function getAllAlbums(req, res) {
//   try {
//     const albums = await albumModel
//       .find()
//       .select("title artist")
//       .populate("artist", "username email");

//     if (albums.length === 0) {
//       return res.status(404).json({ message: "No albums found" });
//     }

//     res.status(200).json({
//       message: "Albums fetched successfully",
//       albums,
//     });

//   } catch (error) {
//     res.status(500).json({ message: "Failed to fetch albums", error: error.message });
//   }
// }


// async function getAlbumById(req, res) {
//   try {
//     const { albumId } = req.params;

//     if (!mongoose.Types.ObjectId.isValid(albumId)) {
//       return res.status(400).json({ message: "Invalid album ID" });
//     }

//     const album = await albumModel
//       .findById(albumId)
//       .populate("artist", "username email")
//       .populate("musics");

//     if (!album) {
//       return res.status(404).json({ message: "Album not found" });
//     }

//     res.status(200).json({
//       message: "Album fetched successfully",
//       album,
//     });

//   } catch (error) {
//     res.status(500).json({ message: "Failed to fetch album", error: error.message });
//   }
// }


// async function getArtistAlbums(req, res) {
//   try {
//     const albums = await albumModel
//       .find({ artist: req.user.id })
//       .populate("musics")
//       .populate("artist", "username email");

//     if (albums.length === 0) {
//       return res.status(404).json({ message: "You have no albums" });
//     }

//     res.status(200).json({
//       message: "Artist albums fetched successfully",
//       albums,
//     });

//   } catch (error) {
//     res.status(500).json({ message: "Failed to fetch artist albums", error: error.message });
//   }
// }


// async function updateAlbum(req, res) {
//   try {
//     const { albumId } = req.params;
//     const { title, music } = req.body;

//     if (!mongoose.Types.ObjectId.isValid(albumId)) {
//       return res.status(400).json({ message: "Invalid album ID" });
//     }

//     const album = await albumModel.findById(albumId);

//     if (!album) {
//       return res.status(404).json({ message: "Album not found" });
//     }

//     if (album.artist.toString() !== req.user.id) {
//       return res.status(403).json({ message: "You can only update your own albums" });
//     }

//     if (title) album.title = title;
//     if (Array.isArray(music) && music.length > 0) album.musics = music;

//     await album.save();

//     res.status(200).json({
//       message: "Album updated successfully",
//       album,
//     });

//   } catch (error) {
//     res.status(500).json({ message: "Failed to update album", error: error.message });
//   }
// }


// async function deleteAlbum(req, res) {
//   try {
//     const { albumId } = req.params;

//     if (!mongoose.Types.ObjectId.isValid(albumId)) {
//       return res.status(400).json({ message: "Invalid album ID" });
//     }

//     const album = await albumModel.findById(albumId);

//     if (!album) {
//       return res.status(404).json({ message: "Album not found" });
//     }

//     if (album.artist.toString() !== req.user.id) {
//       return res.status(403).json({ message: "You can only delete your own albums" });
//     }

//     await album.deleteOne();

//     res.status(200).json({ message: "Album deleted successfully" });

//   } catch (error) {
//     res.status(500).json({ message: "Failed to delete album", error: error.message });
//   }
// }

// module.exports = {
//   createAlbum,
//   getAllAlbums,
//   getAlbumById,
//   getArtistAlbums,
//   updateAlbum,
//   deleteAlbum,
// };