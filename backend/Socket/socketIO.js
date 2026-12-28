import { Server } from 'socket.io';
import express from 'express';
import http from 'http';
import jwt from 'jsonwebtoken';
import cookie from 'cookie'

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    credentials: true,
  },
});

const onlineUsers = new Map();

// JWT Authentication
io.use((socket, next) => {
  try {
    const token = cookie.parse(socket.handshake.headers.cookie || '').token;

    if (!token) {
      return next(new Error('Unauthorized'));
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    socket.userId = String(decoded.id);

    next();
  } catch (error) {
    next(new Error('Unauthorized'));
  }
});

io.on('connection', (socket) => {
  const userId = socket.userId;

  socket.join(`user:${userId}`);
  onlineUsers.set(userId, (onlineUsers.get(userId) || 0) + 1);

  // Send online users
  io.emit('getOnlineUsers', [...onlineUsers.keys()]);

  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
    const count = onlineUsers.get(userId) || 1;
    if (count <= 1) {
      onlineUsers.delete(userId);
    } else {
      onlineUsers.set(userId, count - 1);
    }
    io.emit('getOnlineUsers', [...onlineUsers.keys()]);
  });
});

export const emitNewMessage = (receiverId, message) => {
  io.to(`user:${receiverId}`).emit('newMessage', message);
};

export { app, server, io };
