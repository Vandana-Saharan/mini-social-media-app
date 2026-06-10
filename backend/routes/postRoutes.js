const express = require("express");
const protect = require("../middleware/authMiddleware");
const { createPost ,getAllPosts , updatePost , deletePost , toggleLikePost,getPostsByUser} = require("../controllers/postController");

const router = express.Router();

router.post("/", protect, createPost);
router.get("/", getAllPosts);
router.put("/:id", protect, updatePost);
router.delete("/:id", protect, deletePost);
router.put("/:id/like", protect, toggleLikePost);
router.get("/user/:userId", getPostsByUser);

module.exports = router;