# Cely Chat App - Developer Reference

## 📋 What's Included

### Backend (cely-server.js)
- Express server with Socket.io
- Real-time WebSocket communication
- In-memory message history (last 100 messages)
- Active user tracking
- Typing indicators
- System notifications

### Frontend (public/index.html + client.js + styles.css)
- Modern responsive UI (WhatsApp-like)
- Real-time message display
- User list modal
- Typing indicators
- Character counter
- Connection status indicator
- Mobile-optimized design

### Configuration Files
- `package.json` - Dependencies & scripts
- `.gitignore` - Git ignore patterns
- `README.md` - Full documentation
- `SETUP.md` - Quick start guide

---

## 🔄 How It Works

```
User 1 (Browser)           Server           User 2 (Browser)
    |                        |                    |
    |------ join cely ------->|                    |
    |                         |------ join cely ------>
    |<----- load history -----|                    |
    |                         |<----- load history ----|
    |                         |                    |
    |---- chat message ------->|---- chat message ---->
    |                         |                    |
    |<---- chat message -------|<---- chat message ----|
    |                         |                    |
    |---- typing ------------>|---- user typing ----->
    |                         |                    |
    |---- stop typing ------->|---- user stop typing ->
    |                         |                    |
```

---

## 🛠️ Main Features Explained

### 1. User Joining
```javascript
socket.on('join cely', (username) => {
    // User stored in activeUsers object
    // Message history sent to user
    // Others notified of join
    // User list updated
});
```

### 2. Real-time Messaging
```javascript
socket.on('chat message', (msgText) => {
    // Message created with metadata
    // Saved to history
    // Broadcast to ALL users
});
```

### 3. Typing Indicators
```javascript
socket.on('typing', () => {
    // Emit to all users that someone is typing
});

socket.on('stop typing', () => {
    // Clear typing status
});
```

### 4. User Disconnection
```javascript
socket.on('disconnect', () => {
    // Remove from activeUsers
    // Notify others user left
    // Update user list
});
```

---

## 📊 Data Structures

### Active Users Object
```javascript
activeUsers = {
    "socket_id_123": {
        username: "John",
        socketId: "socket_id_123",
        joinedAt: 1234567890
    },
    "socket_id_456": {
        username: "Jane",
        socketId: "socket_id_456",
        joinedAt: 1234567900
    }
}
```

### Message History Array
```javascript
messageHistory = [
    {
        id: 1234567890,
        sender: "John",
        senderSocketId: "socket_id_123",
        text: "Hello!",
        time: "14:30",
        timestamp: 1234567890
    },
    // ... more messages
]
```

---

## 🎨 UI Components

| Component | File | Purpose |
|-----------|------|---------|
| Login Box | index.html | User entry screen |
| Chat Header | index.html | User info & controls |
| Messages List | client.js | Display messages |
| Input Bar | index.html | Message input |
| Users Modal | index.html | Active users popup |
| System Messages | client.js | Join/leave alerts |
| Typing Indicator | styles.css | Animation |

---

## 🔌 Socket.io Events Summary

### Events (Client → Server)
| Event | Payload | Purpose |
|-------|---------|---------|
| `join cely` | username | User joins chat |
| `chat message` | msgText | Send message |
| `typing` | - | User is typing |
| `stop typing` | - | User stopped typing |
| `get users count` | - | Get total users |

### Events (Server → Client)
| Event | Payload | Purpose |
|-------|---------|---------|
| `load history` | messageArray | History on join |
| `chat message` | messageObj | New message |
| `system message` | text | Join/leave alert |
| `user typing` | username | Show typing |
| `user stop typing` | username | Stop typing |
| `update users` | usersArray | Active users list |
| `users count` | number | Total users |

---

## 🚀 Deployment Checklist

- [ ] Install Node.js on server
- [ ] Install dependencies: `npm install`
- [ ] Set PORT environment variable
- [ ] Add database for message persistence
- [ ] Add user authentication
- [ ] Enable HTTPS/SSL
- [ ] Configure CORS for your domain
- [ ] Set up error logging
- [ ] Add rate limiting
- [ ] Monitor server performance
- [ ] Regular backups

---

## 🔒 Security Considerations

- ✅ HTML escaping (prevents XSS)
- ✅ CORS configured
- ⚠️ TODO: Add user authentication
- ⚠️ TODO: Add message validation
- ⚠️ TODO: Add rate limiting
- ⚠️ TODO: Add logging/monitoring

---

## 📈 Performance Notes

- Messages kept in memory (scalability limit ~1000 concurrent users)
- Last 100 messages retained
- No database queries
- Real-time updates via WebSockets

**For production:** Add database (MongoDB, PostgreSQL) and caching (Redis)

---

## 🐛 Debug Mode

Check browser console (F12) for:
- Socket connection status
- Incoming/outgoing events
- Errors and warnings

Server console shows:
- Connection/disconnection logs
- User count changes
- Message counts

---

## 📝 Common Customizations

### Change App Name
- Server: Line 1 in `cely-server.js`
- Frontend: `index.html` title & `public/styles.css`

### Change Colors
- Primary: `#075e54` (Dark green)
- Accent: `#25d366` (Light green)
- Edit in `public/styles.css`

### Change Port
```javascript
// In cely-server.js
const PORT = process.env.PORT || 8080; // Changed from 3000
```

### Maximum Message Length
```javascript
// In index.html
<input maxlength="1000"> // Changed from 500
```

---

**Ready to customize? Start with the styling and add your branding!** 🎨
