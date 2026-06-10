const User = require("../models/User");

const getMyProfile = async (req, res) => {
  try {
    res.status(200).json({
      success: true,
      user: req.user,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch profile",
      error: error.message,
    });
  }
};const updateMyProfile = async (req, res) => {
  try {
    const { name, bio, profileImage } = req.body;

    if (name !== undefined) {
      req.user.name = name;
    }

    if (bio !== undefined) {
      req.user.bio = bio;
    }

    if (profileImage !== undefined) {
      req.user.profileImage = profileImage;
    }

    const updatedUser = await req.user.save();

    res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      user: {
        id: updatedUser._id,
        name: updatedUser.name,
        email: updatedUser.email,
        bio: updatedUser.bio,
        profileImage: updatedUser.profileImage,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update profile",
      error: error.message,
    });
  }
};

const toggleFollowUser = async (req, res) => {
  try {
    const targetUserId = req.params.userId;
    const currentUserId = req.user._id.toString();

    if (targetUserId === currentUserId) {
      return res.status(400).json({
        success: false,
        message: "You cannot follow yourself",
      });
    }

    const targetUser = await User.findById(targetUserId);

    if (!targetUser) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const isFollowing = req.user.following.some(
      (userId) => userId.toString() === targetUserId
    );

    if (isFollowing) {
      req.user.following = req.user.following.filter(
        (userId) => userId.toString() !== targetUserId
      );

      targetUser.followers = targetUser.followers.filter(
        (userId) => userId.toString() !== currentUserId
      );
    } else {
      req.user.following.push(targetUser._id);
      targetUser.followers.push(req.user._id);
    }

    await req.user.save();
    await targetUser.save();

    res.status(200).json({
      success: true,
      message: isFollowing
        ? "User unfollowed successfully"
        : "User followed successfully",
      followingCount: req.user.following.length,
      followersCount: targetUser.followers.length,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update follow status",
      error: error.message,
    });
  }
};const getAllUsers = async (req, res) => {
  try {
    const users = await User.find()
      .select("-password")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: users.length,
      users,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch users",
      error: error.message,
    });
  }
};
const getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.userId)
      .select("-password")
      .populate("followers", "name profileImage")
      .populate("following", "name profileImage");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.status(200).json({
      success: true,
      user,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch user profile",
      error: error.message,
    });
  }
};

module.exports = {
  getMyProfile,updateMyProfile ,toggleFollowUser,getAllUsers ,getUserById
};