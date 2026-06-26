const socket = io();
let myUsername = "";
let typingTimeout;

// DOM Elements
const loginScreen = document.getElementById('login-screen');
const chatScreen = document.getElementById('chat-screen');
const usernameInput = document.getElementById('username-input');
const loginBtn = document.getElementById('login-btn');

const chatForm = document.getElementById('chat-form');
const messageInput = document.getElementById('message-input');
const messagesList = document.getElementById('messages-list');
const messagesContainer = document.getElementById('messages-container');
const typingIndicator = document.getElementById('typing-indicator');

const usersBtn = document.getElementById('users-btn');
const logoutBtn = document.getElementById('logout-btn');
const usersModal = document.getElementById('users-modal');
const closeModalBtn = document.getElementById('close-modal-btn');
const usersList = document.getElementById('users-list');
const onlineStatus = document.getElementById('online-status');
const charCount = document.getElementById('char-count');

// Helper: Scroll to bottom
function scrollBottom() {
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

// Helper: Format time
function formatTime(timestamp) {
    const date = new Date(timestamp);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

// Helper: Escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// ============================================
// LOGIN HANDLER
// ============================================
loginBtn.addEventListener('click', () => {
    myUsername = usernameInput.value.trim();
    if (myUsername.length < 2) {
        alert('Please enter a name with at least 2 characters');
        return;
    }
    
    loginScreen.classList.add('hidden');
    chatScreen.classList.remove('hidden');
    socket.emit('join cely', myUsername);
    messageInput.focus();
});

// Allow Enter key on login
usernameInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        loginBtn.click();
    }
});

// ============================================
// MESSAGE SENDING
// ============================================
chatForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const msgText = messageInput.value.trim();
    
    if (msgText) {
        socket.emit('chat message', msgText);
        messageInput.value = '';
        charCount.textContent = '';
        socket.emit('stop typing');
        clearTimeout(typingTimeout);
    }
});

// Character counter
messageInput.addEventListener('input', () => {
    const length = messageInput.value.length;
    if (length > 0) {
        charCount.textContent = `${length}/500`;
        socket.emit('typing');
        
        clearTimeout(typingTimeout);
        typingTimeout = setTimeout(() => {
            socket.emit('stop typing');
        }, 3000);
    } else {
        charCount.textContent = '';
        socket.emit('stop typing');
    }
});

// ============================================
// SOCKET.IO EVENTS
// ============================================

// Load message history
socket.on('load history', (history) => {
    messagesList.innerHTML = '';
    history.forEach(msg => appendMessage(msg));
    setTimeout(scrollBottom, 100);
});

// New message received
socket.on('chat message', (data) => {
    appendMessage(data);
    scrollBottom();
});

// System messages (join/leave)
socket.on('system message', (text, data) => {
    const item = document.createElement('li');
    item.className = "system-msg";
    item.innerHTML = `
        <div class="system-msg-content">
            <svg class="system-icon" viewBox="0 0 24 24" width="16" height="16">
                <path fill="currentColor" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z"/>
            </svg>
            <span>${escapeHtml(text)}</span>
        </div>
    `;
    messagesList.appendChild(item);
    scrollBottom();
});

// User typing indicator
socket.on('user typing', (username) => {
    if (username !== myUsername) {
        typingIndicator.classList.remove('hidden');
        scrollBottom();
    }
});

// User stopped typing
socket.on('user stop typing', (username) => {
    typingIndicator.classList.add('hidden');
});

// Update users list
socket.on('update users', (users) => {
    updateUsersList(users);
});

// ============================================
// MESSAGE APPEND
// ============================================
function appendMessage(data) {
    const item = document.createElement('li');
    const isMe = data.sender === myUsername;
    
    item.className = isMe ? 'msg-bubble me' : 'msg-bubble them';
    item.innerHTML = `
        <div class="msg-content">
            ${!isMe ? `<div class="sender-name">${escapeHtml(data.sender)}</div>` : ''}
            <div class="message-text">${escapeHtml(data.text)}</div>
            <div class="message-time">${formatTime(data.timestamp || Date.now())}</div>
        </div>
    `;
    
    messagesList.appendChild(item);
}

// ============================================
// USERS MODAL
// ============================================
usersBtn.addEventListener('click', () => {
    usersModal.classList.toggle('hidden');
});

closeModalBtn.addEventListener('click', () => {
    usersModal.classList.add('hidden');
});

// Close modal when clicking outside
usersModal.addEventListener('click', (e) => {
    if (e.target === usersModal) {
        usersModal.classList.add('hidden');
    }
});

function updateUsersList(users) {
    usersList.innerHTML = '';
    
    if (users.length === 0) {
        usersList.innerHTML = '<p class="no-users">No users online</p>';
        return;
    }
    
    const currentUserIndex = users.findIndex(u => u.username === myUsername);
    
    users.forEach((user, index) => {
        const userItem = document.createElement('div');
        userItem.className = 'user-item';
        
        const isCurrentUser = user.username === myUsername;
        
        userItem.innerHTML = `
            <div class="user-avatar">${user.username.charAt(0).toUpperCase()}</div>
            <div class="user-info">
                <div class="user-name">${escapeHtml(user.username)}</div>
                <div class="user-status">${isCurrentUser ? '(You)' : '● Active'}</div>
            </div>
        `;
        
        usersList.appendChild(userItem);
    });
}

// ============================================
// LOGOUT
// ============================================
logoutBtn.addEventListener('click', () => {
    if (confirm('Are you sure you want to leave?')) {
        socket.disconnect();
        chatScreen.classList.add('hidden');
        loginScreen.classList.remove('hidden');
        myUsername = '';
        usernameInput.value = '';
        messagesList.innerHTML = '';
        usernameInput.focus();
        location.reload();
    }
});

// ============================================
// CONNECTION STATUS
// ============================================
socket.on('connect', () => {
    console.log('Connected to server');
    onlineStatus.textContent = '● Online';
    onlineStatus.classList.remove('offline');
    onlineStatus.classList.add('online');
});

socket.on('disconnect', () => {
    console.log('Disconnected from server');
    onlineStatus.textContent = '● Offline';
    onlineStatus.classList.remove('online');
    onlineStatus.classList.add('offline');
});

// ============================================
// INITIAL SETUP
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    usernameInput.focus();
});
