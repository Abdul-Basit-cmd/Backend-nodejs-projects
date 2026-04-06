require("dotenv").config();
const express = require("express");
const cookieParser = require("cookie-parser");
const authRoutes = require("./routes/auth.routes");
// const musicRoutes = require("./routes/music.routes");
// const albumRoutes = require('./routes/album.routes')
// const playlistRoutes = require("./routes/playlist.routes");

const app = express();

app.use(express.json());
app.use(cookieParser());

// auth routes
app.use("/api/auth", authRoutes);

// // music routes
// app.use("/api/music", musicRoutes);

// // album routes
// app.use("/api/album", albumRoutes);

// // playlist routes
// app.use("/api/playlist", playlistRoutes);

module.exports = app;
