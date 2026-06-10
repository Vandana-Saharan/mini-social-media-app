const express = require("express");
const protect = require("../middleware/authMiddleware");
const { addComment , getCommentsByPost ,updateComment , deleteComment } = require("../controllers/commentController");

const router = express.Router();

router.post("/:postId", protect, addComment);
router.get("/:postId", getCommentsByPost);
router.put("/:commentId", protect, updateComment);
router.delete("/:commentId", protect, deleteComment);


module.exports = router;