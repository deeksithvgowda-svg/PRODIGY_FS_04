const mongoose = require("mongoose");
require("dotenv").config();
const Message = require("./models/Message");
const connectDB = require("./db");

async function clearMessages() {
  await connectDB();
  await Message.deleteMany({});
  console.log("All previous chat messages deleted!");
  mongoose.connection.close();
}

clearMessages();
