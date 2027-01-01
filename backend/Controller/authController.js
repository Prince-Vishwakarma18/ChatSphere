import bcrypt from 'bcryptjs';
import User from '../Models/userModel.js';
import generateToken from '../Utils/generateToken.js';
import { uploadImage } from '../Utils/uploadImage.js';

const defaultProfilePic = 'https://res.cloudinary.com/dicuixtlb/image/upload/v1798807026/user_1_xs69rh.png';

export const signup = async (req, res) => {
  const { fullName, username, password, confirmPassword, gender } = req.body;
  try {
    if (!fullName || !username || !password || !confirmPassword || !gender) {
      return res.status(400).json({ message: 'All fields are required' });
    }
    if (password !== confirmPassword) {
      return res.status(400).json({ message: 'Passwords do not match' });
    }
    const existingUser = await User.findOne({ username });
    if (existingUser) {
      return res.status(400).json({ message: 'Username already exists' });
    }
    const hashedPassword = await bcrypt.hash(password, 10);

    let profilePic = defaultProfilePic;

    if (req.file) {
      const uploadResult = await uploadImage(req.file.buffer, 'profile_pictures');
      profilePic = uploadResult.secure_url;
    }

    const newUser = await User.create({
      fullName,
      username,
      password: hashedPassword,
      gender,
      profilePic,
    });
    generateToken(newUser, res);
    return res.status(201).json({
      message: 'User registered successfully',
      success: true,
      user: {
        id: newUser._id,
        fullName: newUser.fullName,
        username: newUser.username,
        gender: newUser.gender,
        profilePic: newUser.profilePic,
      },
    });
  } catch (error) {
    console.error('Signup error:', error.message);
    return res.status(500).json({ message: 'Internal server error' });
  }
};


export const login = async (req, res) => {
  const { username, password } = req.body;
  try {
    if (!username || !password) {
      return res.status(400).json({ message: 'Username and password are required' });
    }
    const user = await User.findOne({ username });
    if (!user) {
      return res.status(400).json({ message: 'Invalid username or password' });
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid username or password' });
    }
    generateToken(user, res);
    return res.status(200).json({
      message: 'Login successful',
      success:true,
      user: {
        id: user._id,
        fullName: user.fullName,
        username: user.username,
        gender: user.gender,
        profilePic: user.profilePic,
      },
    });
  } catch (error) {
    console.error('Login error:', error.message);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

export const logout = (req, res) => {
  try {
    res.clearCookie('token', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
    });

    return res.status(200).json({
      success: true,
      message: 'Logout successful'
    });
  } catch (error) {
    console.error('Logout error:', error.message);
    return res.status(500).json({ message: 'Internal server error' });
  }
}
