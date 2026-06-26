const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        origin: "*",
        methods: ["GET", "POST"]
    }
});

app.use(express.static(path.join(__dirname, 'public')));

// In-memory "database" for Cely
let activeUsers = {}; // { socketId: { username, socketId, joinedAt } }
let messageHistory = [];
let typingUsers = {}; // { socketId: username }

io.on('connection', (socket) => {
    console.log('User connected to Cely:', socket.id);

    // 1. Handle user joining with a username
    socket.on('join cely', (username) => {
        activeUsers[socket.id] = {
            username,
            socketId: socket.id,
            joinedAt: Date.now()
        };
        
        // Send existing message history to the newly joined user
        socket.emit('load history', messageHistory);
        
        // Send list of active users
        io.emit('update users', Object.values(activeUsers));
        
        // Notify others that someone joined
        io.emit('system message', `${username} joined Cely`, {
            type: 'join',
            username
        });

        console.log(`${username} joined. Total users: ${Object.keys(activeUsers).length}`);
    });

    // 2. Handle incoming chat messages
    socket.on('chat message', (msgText) => {
        const user = activeUsers[socket.id];
        const username = user ? user.username : 'Anonymous';
        
        const messageData = {
            id: Date.now(),
            sender: username,
            senderSocketId: socket.id,
            text: msgText,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            timestamp: Date.now()
        };

        // Save to message history (keep last 100 messages)
        messageHistory.push(messageData);
        if (messageHistory.length > 100) {
            messageHistory.shift();
        }

        // Broadcast to everyone
        io.emit('chat message', messageData);
    });

    // 3. Handle typing indicator
    socket.on('typing', () => {
        const user = activeUsers[socket.id];
        if (user) {
            typingUsers[socket.id] = user.username;
            io.emit('user typing', user.username);
        }
    });

    // 4. Handle stop typing
    socket.on('stop typing', () => {
        const user = activeUsers[socket.id];
        if (user) {
            delete typingUsers[socket.id];
            io.emit('user stop typing', user.username);
        }
    });

    // 5. Handle disconnection
    socket.on('disconnect', () => {
        const user = activeUsers[socket.id];
        if (user) {
            io.emit('system message', `${user.username} left Cely`, {
                type: 'leave',
                username: user.username
            });
            delete activeUsers[socket.id];
            delete typingUsers[socket.id];
            
            // Update user list
            io.emit('update users', Object.values(activeUsers));
            console.log(`${user.username} disconnected. Total users: ${Object.keys(activeUsers).length}`);
        }
    });

    // Get total users count
    socket.on('get users count', () => {
        socket.emit('users count', Object.keys(activeUsers).length);
    });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log(`🚀 Cely Chat App is running at http://localhost:${PORT}`);
    console.log(`Socket.io is ready for real-time messaging`);
});
