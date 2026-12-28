import userModel from '../Models/userModel.js';
import User from '../Models/userModel.js';
import { uploadImage } from '../Utils/uploadImage.js';

export const getUserForSidebar = async (req, res) => {
  try {
    const loggedInUserId = req.user.id;
    const users = await User.find(
      { _id: { $ne: loggedInUserId } },
      '-password'
    );
    if (!users || users.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'No users found',
      });
    }
    res.status(200).json({
      success: true,
      data: users,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching users',
    });
  }
};

export const getUserByUsername = async (req, res) => {
  try {
    const { username } = req.params;
    const user = await User.findOne({ username }, '-password');
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }
    res.status(200).json({
      success: true,
      data: user,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching user',
    });
  }
};


export const updateProfile = async (req, res) => {
  try {
    const { username } = req.body;
    const userId = req.user.id;

    const updateData = {};

    if (username) {
      const existUser = await User.findOne({
        username: username.trim(),
        _id: { $ne: userId },
      });

      if (existUser) {
        return res.status(400).json({
          success: false,
          message: 'Username already exists',
        });
      }

      updateData.username = username.trim();
    }

    if (req.file) {
      const uploadResult = await uploadImage(req.file.buffer, 'profilePicture');

      updateData.profilePic = uploadResult.secure_url;
    }

    if (Object.keys(updateData).length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Nothing to update',
      });
    }

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { $set: updateData },
      {
        returnDocument: 'after',
        runValidators: true,
      }
    ).select('-password');

    if (!updatedUser) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Profile updated successfully',
      user: updatedUser,
    });
  } catch (error) {
    console.error('Update Profile Error:', error);

    return res.status(500).json({
      success: false,
      message: 'Error updating user',
    });
  }
};
