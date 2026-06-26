# Cely Chat App - Quick Command Reference

## 🚀 Essential Commands

### Initial Setup
```bash
# 1. Navigate to project
cd "AMANYA CRESCENT APPLICATION PROJECT"

# 2. Install dependencies (one-time)
npm install

# 3. Start server
npm start

# Server will be at: http://localhost:3000
```

---

## 📝 Common Tasks

### Development
```bash
# Run with auto-reload on file changes
npm run dev

# Normal start
npm start

# Stop server
Ctrl + C
```

### Troubleshooting
```bash
# Clear npm cache
npm cache clean --force

# Reinstall all packages
rm -r node_modules
npm install

# Check Node version
node --version

# Check npm version
npm --version

# Use different port
PORT=8080 npm start

# On Windows PowerShell
$env:PORT=3001; npm start
```

---

## 🌐 Access URLs

```
Local Computer:  http://localhost:3000
With Custom Port: http://localhost:8080

Other Device:    http://192.168.x.x:3000
                 (Replace x.x with your IP)
```

### Find Your IP
```bash
# Windows Command Prompt
ipconfig

# Windows PowerShell
Get-NetIPAddress

# Mac/Linux
ifconfig
```

---

## 📁 Important Files to Edit

```bash
# Server configuration
cely-server.js

# Frontend HTML
public/index.html

# Client JavaScript
public/client.js

# Styling
public/styles.css

# Dependencies
package.json
```

---

## 🔧 Configuration

### Change Server Port
```javascript
// In cely-server.js, line 72:
const PORT = process.env.PORT || 8080; // Change 3000 to desired port
```

### Change App Name
```html
<!-- In public/index.html, line 7 -->
<title>Cely - Messenger</title>
```

### Change Colors
```css
/* In public/styles.css - Search for: */
#075e54  /* Primary green */
#25d366  /* Accent green */
```

---

## 🐛 Debug Commands

### Check Server Logs
```bash
# All output visible in terminal when npm start is running
# Look for:
# - "User connected"
# - "User disconnected"
# - "Cely App is running at..."
```

### Browser Console (F12)
```javascript
// In browser console, you can see:
// - Socket connection logs
// - Events being sent/received
// - Any errors

// Manual events:
socket.emit('chat message', 'Test message');
```

---

## 📊 Useful npm Commands

```bash
# See installed packages
npm list

# Update packages (careful!)
npm update

# Check for outdated packages
npm outdated

# Install specific package
npm install package-name

# Install dev dependency
npm install --save-dev package-name

# Uninstall package
npm uninstall package-name
```

---

## 🔌 Socket.io Test Commands

In browser console:
```javascript
// Get socket ID
socket.id

// Check connection status
socket.connected

// Manual emit
socket.emit('chat message', 'Hello World');

// Manual join (if already joined, will re-join)
socket.emit('join cely', 'TestUser');

// Listen to all events
socket.onAny((event, ...args) => {
    console.log(event, args);
});
```

---

## 📋 Project Folder Structure

```
AMANYA CRESCENT APPLICATION PROJECT/
├── cely-server.js              ← START HERE (Backend)
├── package.json                ← Dependencies
├── public/                      ← Frontend files
│   ├── index.html             ← Chat interface
│   ├── client.js              ← Client code
│   └── styles.css             ← Styling
├── README.md                    ← Full docs
├── SETUP.md                     ← Quick start
├── DEVELOPER_GUIDE.md           ← Technical reference
├── BUILD_SUMMARY.md             ← What was built
└── node_modules/               ← Dependencies (created by npm install)
```

---

## ⚡ Performance Tips

```bash
# Check memory usage
node --expose-gc cely-server.js

# Run with specific memory limit
node --max-old-space-size=512 cely-server.js

# Monitor with nodemon (during development)
npm run dev
```

---

## 🛡️ Security Reminders

```bash
# Never commit node_modules
# .gitignore already configured

# Never commit secrets
# Use .env file for sensitive data

# Always validate user input
# Already implemented: HTML escaping

# Use HTTPS in production
# Add certificate files
```

---

## 📦 Deployment Commands

```bash
# Install production dependencies only
npm install --production

# Check for vulnerabilities
npm audit

# Fix vulnerabilities
npm audit fix

# Create production build
# (For this app, just npm install)
```

---

## 🆘 Quick Fixes

| Problem | Solution |
|---------|----------|
| Port in use | `PORT=3001 npm start` |
| Module not found | `npm install` |
| ENOENT errors | Check file paths |
| Socket errors | Restart server & browser |
| Can't connect | Verify IP address |
| Messages not showing | Check browser console |

---

## 🎓 Learning Commands

```bash
# Check Express version
npm list express

# Check Socket.io version
npm list socket.io

# See all npm scripts available
npm run

# Test server connection
curl http://localhost:3000

# Check what ports are in use
# Windows: netstat -ano | findstr :3000
# Mac: lsof -i :3000
# Linux: sudo lsof -i :3000
```

---

## 💡 Pro Tips

```bash
# Combine commands efficiently
npm install && npm start

# Save command in notepad for quick access
# Create: run.bat (Windows)
```

### run.bat (Windows)
```batch
@echo off
cd "AMANYA CRESCENT APPLICATION PROJECT"
npm start
pause
```

Then double-click `run.bat` to start!

---

## 📞 Getting Help

1. Check error message carefully
2. Look in browser console (F12)
3. Check server terminal for logs
4. Read README.md or DEVELOPER_GUIDE.md
5. Review troubleshooting section

---

## ✅ Checklist Before Running

- [ ] Node.js installed (`node --version`)
- [ ] npm installed (`npm --version`)
- [ ] In correct folder
- [ ] Ran `npm install`
- [ ] Port 3000 available
- [ ] Internet connection active
- [ ] Firewall not blocking

---

**Save this file for quick reference!** 📌

**Quick Start:** 
```
npm install && npm start
```
Then open: `http://localhost:3000`
