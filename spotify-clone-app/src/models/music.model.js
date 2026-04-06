// const mongoose = require("mongoose");

// const musicSchema = new mongoose.Schema({
//   uri: { type: String, required: true },
//   thumbnail: { type: String, default: "https://via.placeholder.com/150" },
//   title: { type: String, required: true },
//   genre: { type: String, enum: ["Pop", "Rock", "Hip-Hop", "Jazz", "Lo-fi", "Classical", "Other"], default: "Other" },
//   duration: { type: String },
//   artist: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }, // Uppercase U
//   likes: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }], // Uppercase U
//   plays: { type: Number, default: 0 }
// }, { timestamps: true });

// module.exports = mongoose.model("Music", musicSchema);