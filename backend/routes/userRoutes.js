const express = require("express");
const protect = require("../middleware/authMiddleware");

const { getMyProfile ,updateMyProfile , toggleFollowUser, getAllUsers,getUserById} = require("../controllers/userController");

const router = express.Router();

router.get("/", getAllUsers);
router.get("/me", protect, getMyProfile);
router.put("/me", protect, updateMyProfile);
router.put("/:userId/follow", protect, toggleFollowUser);
router.get("/:userId", getUserById);
module.exports = router;