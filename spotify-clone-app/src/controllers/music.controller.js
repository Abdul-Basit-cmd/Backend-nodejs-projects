// const musicModel = require("../models/music.model");
// const { uploadFile } = require("../services/storage.service");
// const mongoose = require("mongoose");


// async function createMusic(req, res) {
//   try {
//     const { title, genre } = req.body;
//     const files = req.files; 

//     if (!files || !files.music) {
//       return res.status(400).json({ message: "Music file is required" });
//     }

 
//     const musicResult = await uploadFile(files.music[0].buffer.toString("base64"));
    
//     let thumbnailUrl = "https://via.placeholder.com/150";
//     if (files.thumbnail) {
//       const thumbResult = await uploadFile(files.thumbnail[0].buffer.toString("base64"));
//       thumbnailUrl = thumbResult.url;
//     }

//     const music = await musicModel.create({
//       title,
//       genre: genre || "Other",
//       uri: musicResult.url,
//       thumbnail: thumbnailUrl,
//       artist: req.user.id,
//     });

//     res.status(201).json({ message: "Music created successfully", music });
//   } catch (error) {
//     res.status(500).json({ message: "Upload failed", error: error.message });
//   }
// }

// async function getAllMusic(req, res) {
//   try {
//     const musics = await musicModel
//       .find()
//       .populate("artist", "username email");

//     res.status(200).json({
//       message: "Music fetched successfully",
//       musics,
//     });

//   } catch (error) {
//     res.status(500).json({
//       message: "Failed to fetch music",
//       error: error.message,
//     });
//   }
// }


// async function getMusicById(req, res) {
//   try {
//     const { musicId } = req.params;

//     if (!mongoose.Types.ObjectId.isValid(musicId)) {
//       return res.status(400).json({
//         message: "Invalid music ID",
//       });
//     }

//     const music = await musicModel
//       .findById(musicId)
//       .populate("artist", "username email");

//     if (!music) {
//       return res.status(404).json({
//         message: "Music not found",
//       });
//     }

//     res.status(200).json({
//       message: "Music fetched successfully",
//       music,
//     });

//   } catch (error) {
//     res.status(500).json({
//       message: "Failed to fetch music",
//       error: error.message,
//     });
//   }
// }


// async function getArtistMusics(req, res) {
//   try {
//     const musics = await musicModel
//       .find({ artist: req.user.id })
//       .populate("artist", "username email");

//     res.status(200).json({
//       message: "Artist music fetched successfully",
//       musics,
//     });

//   } catch (error) {
//     res.status(500).json({
//       message: "Failed to fetch artist music",
//       error: error.message,
//     });
//   }
// }


// async function updateMusic(req, res) {
//   try {
//     const { musicId } = req.params;
//     const { title } = req.body;
//     const file = req.file;

//     if (!mongoose.Types.ObjectId.isValid(musicId)) {
//       return res.status(400).json({
//         message: "Invalid music ID",
//       });
//     }

//     const music = await musicModel.findById(musicId);

//     if (!music) {
//       return res.status(404).json({
//         message: "Music not found",
//       });
//     }

//     if (music.artist.toString() !== req.user.id) {
//       return res.status(403).json({
//         message: "You can only update your own music",
//       });
//     }

//     if (title) {
//       music.title = title;
//     }

//     if (file) {
//       const result = await uploadFile(file.buffer.toString("base64"));
//       music.uri = result.url;
//     }

//     await music.save();

//     res.status(200).json({
//       message: "Music updated successfully",
//       music,
//     });

//   } catch (error) {
//     res.status(500).json({
//       message: "Failed to update music",
//       error: error.message,
//     });
//   }
// }

// async function deleteMusic(req, res) {
//   try {
//     const { musicId } = req.params;

//     if (!mongoose.Types.ObjectId.isValid(musicId)) {
//       return res.status(400).json({
//         message: "Invalid music ID",
//       });
//     }

//     const music = await musicModel.findById(musicId);

//     if (!music) {
//       return res.status(404).json({
//         message: "Music not found",
//       });
//     }

//     if (music.artist.toString() !== req.user.id) {
//       return res.status(403).json({
//         message: "You can only delete your own music",
//       });
//     }

//     await music.deleteOne();

//     res.status(200).json({
//       message: "Music deleted successfully",
//     });

//   } catch (error) {
//     res.status(500).json({
//       message: "Failed to delete music",
//       error: error.message,
//     });
//   }
// }

// module.exports = {
//   createMusic,
//   getAllMusic,
//   getMusicById,
//   getArtistMusics,
//   updateMusic,
//   deleteMusic,
// };