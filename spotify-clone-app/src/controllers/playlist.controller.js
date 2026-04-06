// const playlistModel = require("../models/playlist.model");

// async function createPlaylist(req, res) {
//   try {
//     const { name, description, isPrivate } = req.body;
//     const playlist = await playlistModel.create({
//       name,
//       description,
//       isPrivate,
//       owner: req.user.id,
//     });
//     res.status(201).json({ message: "Playlist created", playlist });
//   } catch (error) {
//     res.status(500).json({ message: "Error", error: error.message });
//   }
// }

// async function addTrackToPlaylist(req, res) {
//   try {
//     const { playlistId, musicId } = req.body;
//     const playlist = await playlistModel.findById(playlistId);

//     if (playlist.owner.toString() !== req.user.id) {
//       return res.status(403).json({ message: "Unauthorized" });
//     }

//     if (!playlist.tracks.includes(musicId)) {
//       playlist.tracks.push(musicId);
//       await playlist.save();
//     }

//     res.status(200).json({ message: "Track added to playlist", playlist });
//   } catch (error) {
//     res.status(500).json({ message: "Error", error: error.message });
//   }
// }

// async function getUserPlaylists(req, res) {
//   try {
//     const playlists = await playlistModel
//       .find({ owner: req.user.id })
//       .populate("tracks");
//     res.status(200).json({ playlists });
//   } catch (error) {
//     res
//       .status(500)
//       .json({ message: "Error fetching playlists", error: error.message });
//   }
// }

// async function getPlaylistById(req, res) {
//   try {
//     const { playlistId } = req.params;
//     const playlist = await playlistModel
//       .findById(playlistId)
//       .populate("tracks")
//       .populate("owner", "username");

//     if (!playlist)
//       return res.status(404).json({ message: "Playlist not found" });

//     res.status(200).json({ playlist });
//   } catch (error) {
//     res.status(500).json({ message: "Error", error: error.message });
//   }
// }

// module.exports = { createPlaylist, addTrackToPlaylist, getUserPlaylists, getPlaylistById };
