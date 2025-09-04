class SocketService {
  constructor(io) {
    this.io = io;
    this.rooms = new Map(); // Track participants in each room
    this.userRooms = new Map(); // Track which room each user is in
    this.setupSocketHandlers();
  }

  setupSocketHandlers() {
    this.io.on("connection", (socket) => {
      console.log("User connected:", socket.id);

      // Join room
      socket.on("join-room", (roomId, username) => {
        socket.join(roomId);
        
        // Initialize room if it doesn't exist
        if (!this.rooms.has(roomId)) {
          this.rooms.set(roomId, new Map());
        }
        
        // Add user to room
        this.rooms.get(roomId).set(socket.id, {
          socketId: socket.id,
          username: username,
          joinedAt: new Date()
        });
        
        // Track which room this user is in
        this.userRooms.set(socket.id, roomId);
        
        // Get current participants list
        const participants = Array.from(this.rooms.get(roomId).values());
        
        console.log(`User ${username} (${socket.id}) joined room ${roomId}`);
        console.log(`Room ${roomId} now has ${participants.length} participants:`, 
          participants.map(p => p.username));
        
        // Send complete participant list to ALL users in the room (including the new user)
        this.io.to(roomId).emit("participants-updated", participants);
        
        // Also send room-joined confirmation to the new user
        socket.emit("room-joined", {
          participants: participants,
          roomId: roomId
        });
      });

      // Handle disconnect
      socket.on("disconnect", () => {
        const roomId = this.userRooms.get(socket.id);
        
        if (roomId && this.rooms.has(roomId)) {
          // Get user info before removing
          const userInfo = this.rooms.get(roomId).get(socket.id);
          const username = userInfo ? userInfo.username : socket.id;
          
          // Remove user from room
          this.rooms.get(roomId).delete(socket.id);
          this.userRooms.delete(socket.id);
          
          // Get updated participants list
          const participants = Array.from(this.rooms.get(roomId).values());
          
          console.log(`User ${username} (${socket.id}) disconnected from room ${roomId}`);
          console.log(`Room ${roomId} now has ${participants.length} participants:`, 
            participants.map(p => p.username));
          
          // Clean up empty rooms
          if (participants.length === 0) {
            this.rooms.delete(roomId);
            console.log(`Room ${roomId} is now empty and removed`);
          } else {
            // Send updated participant list to remaining users
            this.io.to(roomId).emit("participants-updated", participants);
          }
        }
        
        console.log(`User disconnected: ${socket.id}`);
      });

      // WebRTC signaling - FIXED
      socket.on("offer", (data) => {
        const { offer, to } = data;
        socket.to(to).emit("offer", {
          offer: offer,
          from: socket.id
        });
      });

      socket.on("answer", (data) => {
        const { answer, to } = data;
        socket.to(to).emit("answer", {
          answer: answer,
          from: socket.id
        });
      });

      socket.on("ice-candidate", (data) => {
        const { candidate, to } = data;
        socket.to(to).emit("ice-candidate", {
          candidate: candidate,
          from: socket.id
        });
      });

      // Chat messages
      socket.on("chat-message", (message, roomId, username) => {
        this.io.to(roomId).emit("chat-message", {
          message,
          username,
          timestamp: new Date().toISOString(),
        });
      });

      // Screen sharing
      socket.on("screen-share-start", (roomId) => {
        socket.to(roomId).emit("screen-share-start", socket.id);
      });

      socket.on("screen-share-stop", (roomId) => {
        socket.to(roomId).emit("screen-share-stop", socket.id);
      });

      // Add utility method to get room info (for debugging)
      socket.on("get-room-info", (roomId) => {
        if (this.rooms.has(roomId)) {
          const participants = Array.from(this.rooms.get(roomId).values());
          socket.emit("room-info", {
            roomId: roomId,
            participants: participants,
            count: participants.length
          });
        }
      });
    });
  }

  // Utility method to get room participants (can be called from other services)
  getRoomParticipants(roomId) {
    if (this.rooms.has(roomId)) {
      return Array.from(this.rooms.get(roomId).values());
    }
    return [];
  }

  // Utility method to get all rooms
  getAllRooms() {
    const roomList = [];
    for (const [roomId, participants] of this.rooms) {
      roomList.push({
        roomId: roomId,
        participantCount: participants.size,
        participants: Array.from(participants.values())
      });
    }
    return roomList;
  }
}

module.exports = SocketService;