import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import cors from "cors";
import { connectDB } from "./Config/Connectdb.js";
import authRoutes from "./Routes/authRoute.js";
import userRoutes from "./Routes/userRoute.js";
import messageRoutes from "./Routes/messageRoute.js";
import { app, server } from "./Socket/socketIO.js";

dotenv.config();
const PORT = process.env.PORT || 3000;

app.use(cookieParser());
app.use(express.json());
app.use(cors(
  {
    origin: process.env.FRONTEND_URL,
    credentials: true
  }
));

app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/user", userRoutes);
app.use("/api/v1/message", messageRoutes);

const startServer = async () => {
  await connectDB();
  server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  })
}

startServer();
