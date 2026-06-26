# 💬 Cely - WhatsApp-like Chat Application

A real-time chat application built with Node.js, Express, and Socket.io. It provides instant messaging with a modern, clean interface similar to WhatsApp.

## Features

✅ **Real-time Messaging** - Instant message delivery using WebSockets  
✅ **User Management** - Join chat with a username  
✅ **Active Users List** - See who's currently online  
✅ **Typing Indicators** - See when someone is typing  
✅ **System Notifications** - Get alerts when users join/leave  
✅ **Message History** - Load previous messages on login  
✅ **Responsive Design** - Works on desktop and mobile  
✅ **Modern UI** - Clean, intuitive WhatsApp-like interface  
✅ **Emoji Support** - Use emojis in messages  
✅ **Character Counter** - Know how many characters you're typing  

## Project Structure

```
AMANYA CRESCENT APPLICATION PROJECT/
├── cely-server.js              # Backend server (improved)
├── package.json                # Project dependencies
├── public/
│   ├── index.html             # Main HTML file
│   ├── client.js              # Client-side JavaScript
│   └── styles.css             # Styling
├── cely.html                   # Original HTML (can be replaced)
├── Cely.css                    # Original CSS (can be replaced)
└── cely.js                     # Original server (use cely-server.js instead)
```

## Installation

### Prerequisites
- Node.js (v14 or higher)
- npm (Node Package Manager)

### Steps

1. **Navigate to the project directory:**
   ```bash
   cd "AMANYA CRESCENT APPLICATION PROJECT"
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the server:**
   ```bash
   npm start
   ```
   
   Or for development with auto-reload:
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   - Navigate to: `http://localhost:3000`

5. **Start chatting:**
   - Enter your name and click "Join Chat"
   - Invite others to join and start messaging!

## Usage

### Sending Messages
- Type your message in the input field
- Press Enter or click the Send button (arrow icon)
- Message appears instantly for all connected users

### Viewing Active Users
- Click the Users icon (👥) in the header
- See a list of all users currently online
- Your name will show "(You)"

### Typing Indicators
- When someone is typing, you'll see typing dots
- Stops automatically after 3 seconds of inactivity

### System Messages
- See notifications when users join or leave the chat

### Logout
- Click the Logout button (arrow out icon) in the header
- Confirm to disconnect

## Technologies Used

### Backend
- **Node.js** - JavaScript runtime
- **Express** - Web framework
- **Socket.io** - Real-time communication library
- **HTTP** - Server protocol

### Frontend
- **HTML5** - Structure
- **CSS3** - Modern styling and animations
- **JavaScript (ES6+)** - Client-side logic
- **Socket.io Client** - WebSocket communication

## API Events

### Server → Client Events
- `load history` - Sends message history to new user
- `chat message` - New message received
- `system message` - User join/leave notifications
- `user typing` - Someone is typing
- `user stop typing` - Someone stopped typing
- `update users` - List of active users
- `users count` - Total number of users online

### Client → Server Events
- `join cely` - User joins chat with username
- `chat message` - Send a message
- `typing` - User started typing
- `stop typing` - User stopped typing
- `get users count` - Request current user count

## Configuration

### Port
- Default: `3000`
- Change with environment variable: `PORT=8080 npm start`

### Message History
- Last 100 messages are kept in memory
- Older messages are automatically removed

### User Timeout
- Typing indicator resets after 3 seconds of inactivity

## Browser Compatibility

✅ Chrome/Edge (Latest)  
✅ Firefox (Latest)  
✅ Safari (Latest)  
✅ Mobile browsers  

## Security Notes

- Messages are stored in memory (not persistent)
- No user authentication implemented (add authentication for production)
- HTML is escaped to prevent XSS attacks
- CORS enabled for development

## Future Enhancements

- [ ] User authentication & registration
- [ ] Message persistence (Database)
- [ ] Private one-on-one messaging
- [ ] Message search functionality
- [ ] File sharing/image upload
- [ ] Emoji picker
- [ ] User profiles with avatars
- [ ] Message reactions/reactions
- [ ] Read receipts
- [ ] User status (Online/Away/Busy)
- [ ] Message editing & deletion
- [ ] Notification sounds
- [ ] Dark mode

## Troubleshooting

### Port Already in Use
```bash
# Change port
PORT=3001 npm start
```

### Cannot Connect to Server
- Ensure server is running
- Check console for errors
- Verify firewall settings
- Try refreshing the page

### Messages Not Showing
- Check browser console for errors
- Verify Socket.io connection in DevTools
- Ensure all users are connected to same server

## File Guide

| File | Purpose |
|------|---------|
| `cely-server.js` | Main server file (use this!) |
| `public/index.html` | Main chat interface |
| `public/client.js` | Client-side logic & Socket.io events |
| `public/styles.css` | Modern UI styling |
| `package.json` | Project metadata & dependencies |

## License

MIT License - Feel free to use and modify

## Support

For issues or questions:
1. Check the troubleshooting section
2. Review browser console for errors
3. Verify all files are in place
4. Ensure dependencies are installed

---

**Happy Chatting! 🎉**

Built with ❤️ using Node.js and Socket.io
