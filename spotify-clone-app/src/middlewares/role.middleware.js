const isArtist = (req, res, next) => {
  if (req.user.role !== "artist") {
    return res.status(403).json({ message: "Artist access only" });
  }
  next();
};

const isUser = (req, res, next) => {
  if (req.user.role !== "user" && req.user.role !== "artist") {
    return res.status(403).json({ message: "User access only" });
  }
  next();
};

const isAdmin = (req, res, next) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Admin access only" });
  }
  next();
};

module.exports = { isArtist, isUser, isAdmin };