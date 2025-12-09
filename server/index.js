// server/index.js

const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
require('dotenv').config();
const connectDB = require('./db');
const authRoutes = require('./routes/authRoutes');
const Message = require('./models/Message');

// Connect to MongoDB
connectDB();

// ---------------------------------------------
// EXPRESS APP SETUP
// ---------------------------------------------
const app = express();
const server = http.createServer(app);
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// API Routes
app.use('/api/auth', authRoutes);

app.get('/', (req, res) => {
  res.send('Chat Server is Running!');
});

// ---------------------------------------------
// SOCKET.IO REAL-TIME SETUP
// ---------------------------------------------
const io = new Server(server, {
  cors: {
    origin: "*",          // allow all frontends
    methods: ["GET", "POST"]
  }
});

io.on('connection', (socket) => {
  console.log(`User Connected: ${socket.id}`);

  // Handle user joining a room
  socket.on('join_room', async (ROOM_ID) => {
    socket.join(ROOM_ID);
    console.log(`User ${socket.id} joined room: ${ROOM_ID}`);

    // ❌ We are NOT sending old messages now
    // So no messageHistory, no socket.emit('message_history', ...)
    // Chat will start empty for this user.
  });

  // Handle user sending message
  socket.on('send_message', async (data) => {

    // Send message to everyone in the room (real-time)
    io.to(data.room).emit('receive_message', data);

    // Still save to MongoDB (optional feature)
    try {
      await Message.create({
        room: data.room,
        author: data.author,
        message: data.message,
        time: data.time,
      });
    } catch (error) {
      console.error('Error saving message:', error);
    }
  });

  // Handle disconnect
  socket.on('disconnect', () => {
    console.log("User Disconnected", socket.id);
  });
});

// ---------------------------------------------
// START SERVER
// ---------------------------------------------
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
