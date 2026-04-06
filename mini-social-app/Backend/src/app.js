const express = require("express");
const multer = require("multer");
const uploadFile = require("./services/storage.service");
const postModel = require("./models/post.model");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const upload = multer({ storage: multer.memoryStorage() });

app.post("/create-post", upload.single("image"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        message: "Image is required",
      });
    }

    const result = await uploadFile(req.file.buffer);
    const post = await postModel.create({
      image: result.url,
      caption: req.body.caption,
    });
    return res.status(201).json({
      message: "Post created successfully",
      post,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error creating post",
      error: error.message,
    });
  }
});

app.get("/posts", async (req, res) => {
  try {
    const posts = await postModel.find();
    return res.status(200).json({
      message: "Posts retrieved successfully",
      posts,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error retrieving posts",
      error: error.message,
    });
  }
});

app.patch("/update-post/:id", upload.single("image"), async (req, res) => {
  try {
    const postId = req.params.id;
    const updateData = {};

    if (req.file) {
      const result = await uploadFile(req.file.buffer);
      updateData.image = result.url;
    }

    if (req.body.caption) {
      updateData.caption = req.body.caption;
    }

    if (Object.keys(updateData).length === 0) {
      return res.status(400).json({
        message: "Nothing to update",
      });
    }

    const updatedPost = await postModel.findByIdAndUpdate(postId, updateData, {
      new: true,
    });

    if (!updatedPost) {
      return res.status(404).json({
        message: "Post not found",
      });
    }

    return res.status(200).json({
      message: "Post updated successfully",
      post: updatedPost,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error updating post",
      error: error.message,
    });
  }
});

module.exports = app;
