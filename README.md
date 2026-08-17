# 🎥 PeerPrep

PeerPrep is a real-time peer learning platform that connects students for collaborative learning through random, interest-based video sessions.

The project is inspired by the concept of random video matching platforms, but is designed around **peer-to-peer learning and collaboration**.

---

## ✨ Features

- 🎯 **Interest-Based Matching** — Connect with peers based on shared interests.
- 🎥 **Video Calling** — Real-time video communication using ZEGOCLOUD.
- 💬 **In-Call Chat** — Communicate with your matched peer during a session.
- 🔄 **Random Peer Matching** — Get matched with another available learner.
- ⚡ **Real-Time Communication** — Socket.IO-based real-time events and matching.
- 📱 **Responsive Interface** — Designed to work across different screen sizes.

---

## 🏗️ How It Works

```text
        Student
           │
           ▼
     Select Interests
           │
           ▼
    Matching System
           │
           ▼
   Socket.IO Server
           │
           ▼
    Matched with Peer
           │
           ▼
     Video Session
           │
       ┌───┴───┐
       ▼       ▼
     Video    Chat
       │       │
       └───┬───┘
           ▼
    Collaborative
       Learning
