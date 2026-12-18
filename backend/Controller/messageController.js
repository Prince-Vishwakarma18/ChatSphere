import Conversation from '../Models/conversationModel.js';
import Message from '../Models/MessageModel.js';
import { emitNewMessage } from '../Socket/socketIO.js';
import { uploadImage } from '../Utils/uploadImage.js';

export const sendMessage = async (req, res) => {
  try {
    const senderId = req.user.id;
    const recieverId = req.params.receiverId;
    console.log('receiverId', recieverId);
    const { text } = req.body;

    if (!text && !req.file) {
      return res.status(400).json({
        success: false,
        message: 'Message must have text or an image',
      });
    }
    let conversation = await Conversation.findOne({
      participants: { $all: [senderId, recieverId] },
    });

    if (!conversation) {
      conversation = await Conversation.create({
        participants: [senderId, recieverId],
      });
    }

    let imageUrl = '';
    if (req.file) {
      const uploadResult = await uploadImage(req.file.buffer, 'message_images');
      imageUrl = uploadResult.secure_url;
    }

    const newMessage = await Message.create({
      conversationId: conversation._id,
      senderId,
      receiverId: recieverId,
      text: text?.trim() || '',
      image: imageUrl,
    });

    conversation.lastMessage = newMessage._id;
    await conversation.save();

    // Socket.io
    emitNewMessage(recieverId, newMessage);

    res.status(201).json({
      success: true,
      message: 'Message sent successfully',
      data: newMessage,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error sending message',
      error: error.message,
    });
  }
};

export const getMessages = async (req, res) => {
  try {
    const userId = req.user.id;
    const { receiverId } = req.params;

    const conversation = await Conversation.findOne({
      participants: { $all: [userId, receiverId] },
    });

    if (!conversation) {
      return res.status(200).json({
        success: true,
        data: [],
      });
    }

    const messages = await Message.findOne({
      conversationId: conversation._id,
    })
      .sort({ createdAt: 1 })
      .populate('senderId', 'username profilePic');

    res.status(200).json({
      success: true,
      data: messages,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching messages',
    });
  }
};
