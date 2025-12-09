Real-Time Private Chat Application

A real-time private messaging web application built using React, Node.js, Express, Socket.IO, and MongoDB.
The project enables users to log in, initiate private 1-to-1 chats, and exchange messages instantly using WebSocket technology.

🚀 Features
🔹 User Authentication

Simple username-based login (for demo purposes).

Each user enters a unique username to join the chat system.

🔹 Private Chat (Direct Messaging)

Users can start a private conversation by entering the other user's username.

A unique room ID is generated for each pair of users.

Messages are sent only within that private room.

🔹 Real-Time Messaging (Socket.IO)

Messages are delivered instantly with no page refresh.

WebSocket technology ensures fast, bi-directional communication.

🔹 Message Storage (MongoDB)

Messages are saved in MongoDB for persistence.

Older chat messages can be loaded when a user joins a room.

🔹 Clean UI

Login page

Chat partner selection

Live chat screen

🛠️ Tech Stack
Frontend

React.js

Socket.IO Client

CSS (Basic styling)

Backend

Node.js

Express.js

Socket.IO

MongoDB + Mongoose

Other Tools

dotenv

cors

📦 Project Structure
PRODIGY_FS_04-main
│
├── client/              # React frontend
│   ├── public/
│   └── src/App.js       # Chat and login UI
│
├── server/              # Backend (Node.js + Express)
│   ├── index.js         # Socket.IO + server config
│   ├── db.js            # MongoDB connection
│   ├── models/
│   │   ├── User.js
│   │   └── Message.js
│   └── routes/
│       └── authRoutes.js
│
└── README.md            # Documentation

⚙️ Installation & Setup
1️⃣ Clone the Repository
git clone https://github.com/deeksithvgowda-svg/PRODIGY_FS_04.git
cd PRODIGY_FS_04-main

🟣 Backend Setup (Node + Express)
cd server
npm install
npm start


You should see:

MongoDB connected
Server running on port 3001

🔵 Frontend Setup (React)
cd client
npm install
npm start


React will open at:

http://localhost:3000

💬 How to Use the App
1️⃣ Login

Enter a username (example: user1).

2️⃣ Choose Chat Partner

Enter another username (example: user2) to start a private chat.

3️⃣ Open another browser window

Login as:

user2

4️⃣ Start Messaging

Messages will appear instantly on both sides.

🧠 How Private Rooms Work

A private room ID is created by sorting both usernames:

roomId = sort([userA, userB]).join("_")


Example:

user1_user2


Both users join the same room → only they can see the messages.

🔮 Future Enhancements

File & Image sharing

Typing indicators

“Online” or “Last Seen” status

JWT Authentication

Group chat rooms

Push notifications

👤 Author

Deeksith  Gowda kv
Real-Time Chat Application Developer

📝 License

This project is for educational and learning purposes.