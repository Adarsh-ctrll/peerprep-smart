# 🎥 PeerPrep

PeerPrep is a real-time peer learning platform that connects students for collaborative learning through random, interest-based video sessions.

Inspired by the concept of random video matching platforms, PeerPrep focuses on helping students discover peers with similar interests and learn together through real-time video communication.

🔗 **Live Demo:** https://peerprep-smart.vercel.app/
## ✨ Features

- 🎯 Interest-Based Matching
- 🔄 Random Peer Matching
- 🎥 Real-Time Video Calling
- 💬 In-Call Chat
- ⚡ Real-Time Communication
- 📱 Responsive Design

## 🛠️ Tech Stack

**Frontend**
- Next.js
- React.js
- Tailwind CSS

**Backend**
- Node.js
- Express.js
- Socket.IO

**Video Communication**
- ZEGOCLOUD

**Database**
- MongoDB

**Deployment**
- Vercel
- Render

## ⚡ Real-Time Communication

PeerPrep uses Socket.IO to handle real-time communication and peer matching.

The basic flow is:

User A → Socket.IO Server → Matching → User B

Once two users are matched:

User A ↔ Video Session ↔ User B

User A ↔ Chat ↔ User B

Socket.IO handles real-time events such as user connections, matchmaking, and communication between connected users.

## 🎥 Video Communication

ZEGOCLOUD is integrated into PeerPrep to provide real-time video communication.

After two users are matched, they can join a shared video session and communicate with each other.

## 🚀 Getting Started

### Prerequisites

- Node.js
- npm
- MongoDB
- Git

### Clone the Repository

```bash
git clone https://github.com/Adarsh-ctrll/PeerPrep.git
cd PeerPrep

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
