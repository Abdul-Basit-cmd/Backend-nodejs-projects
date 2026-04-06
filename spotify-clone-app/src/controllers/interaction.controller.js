// const musicModel = require("../models/music.model");
// const mongoose = require("mongoose");


// async function toggleLike(req, res) {
//   try {
//     const { musicId } = req.params;
//     const userId = req.user.id;

//     const music = await musicModel.findById(musicId);
//     if (!music) return res.status(404).json({ message: "Music not found" });

//     // Check if user already liked the music
//     const isLiked = music.likes.includes(userId);

//     if (isLiked) {
//       // Agar pehle se liked hai toh remove kardo (Unlike)
//       music.likes = music.likes.filter(id => id.toString() !== userId);
//     } else {
//       // Agar liked nahi hai toh add kardo (Like)
//       music.likes.push(userId);
//     }

//     await music.save();

//     res.status(200).json({
//       message: isLiked ? "Unliked successfully" : "Liked successfully",
//       likesCount: music.likes.length,
//       isLiked: !isLiked
//     });
//   } catch (error) {
//     res.status(500).json({ message: "Server error", error: error.message });
//   }
// }


// async function incrementPlay(req, res) {
//   try {
//     const { musicId } = req.params;

//     const music = await musicModel.findByIdAndUpdate(
//       musicId,
//       { $inc: { plays: 1 } }, 
//       { new: true }
//     );

//     if (!music) return res.status(404).json({ message: "Music not found" });

//     res.status(200).json({ message: "Play count updated", plays: music.plays });
//   } catch (error) {
//     res.status(500).json({ message: "Server error", error: error.message });
//   }
// }

// module.exports = { toggleLike, incrementPlay };