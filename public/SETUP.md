## Quick Start Guide - Cely Chat Application

### 🚀 Get Running in 3 Steps

#### Step 1: Install Dependencies
Open PowerShell or Command Prompt in the project folder:
```powershell
npm install
```

#### Step 2: Start the Server
```powershell
npm start
```

You should see:
```
🚀 Cely Chat App is running at http://localhost:3000
Socket.io is ready for real-time messaging
```

#### Step 3: Open in Browser
1. Open: **http://localhost:3000**
2. Enter your name
3. Click "Join Chat"
4. Open another browser tab/window with the same URL
5. Enter a different name and join
6. Start messaging!

---

### 💡 How to Use

**Send a Message:**
- Type message → Press Enter or click Send button

**See Active Users:**
- Click the Users icon (👥) at the top

**Leave Chat:**
- Click the Logout button → Confirm

---

### 🔧 Development Mode (Auto-Reload)

If you want the server to restart automatically when you make changes:

```powershell
npm run dev
```

(Requires `nodemon` - installed with `npm install`)

---

### 📱 Test on Multiple Devices

**Same Computer:**
- Open multiple browser tabs/windows at `http://localhost:3000`

**Different Computers (Same Network):**
1. Find your computer's IP: `ipconfig` (look for IPv4)
2. On other computer: `http://YOUR_IP:3000`

---

### ❌ Troubleshooting

**Port 3000 Already in Use?**
```powershell
# Use a different port
$env:PORT=8080; npm start
```

**Dependencies Not Installed?**
```powershell
npm install
```

**Server Not Responding?**
- Stop: Press `Ctrl + C` in terminal
- Restart: `npm start`

---

### 📁 File Structure Reference

```
├── cely-server.js      ← Main server (START HERE)
├── public/
│   ├── index.html      ← Chat interface
│   ├── client.js       ← Chat logic
│   └── styles.css      ← Styling
└── package.json        ← Dependencies
```

---

### ✨ Features to Try

- ✅ Send messages in real-time
- ✅ See who's online
- ✅ Typing indicators
- ✅ System notifications
- ✅ Message history
- ✅ Responsive mobile design

---

**Ready? Start with: `npm install` then `npm start`** 🎉
