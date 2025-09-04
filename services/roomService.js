const Room = require("../models/Room");

class RoomService {
  generateRoomId() {
    return (
      Math.random().toString(36).substring(2, 15) +
      Math.random().toString(36).substring(2, 15)
    );
  }

  async createRoom(roomData, hostUsername) {
    const { name } = roomData;
    const roomId = this.generateRoomId();

    const room = new Room({
      roomId,
      name,
      host: hostUsername,
      participants: [hostUsername],
    });

    await room.save();

    return {
      roomId,
      name,
      host: hostUsername,
    };
  }

  async joinRoom(roomId, username) {
    const room = await Room.findOne({ roomId, isActive: true });
    if (!room) {
      throw new Error("Room not found");
    }

    if (!room.participants.includes(username)) {
      room.participants.push(username);
      await room.save();
    }

    return {
      roomId: room.roomId,
      name: room.name,
      host: room.host,
    };
  }

  async getRoomInfo(roomId) {
    const room = await Room.findOne({ roomId, isActive: true });
    if (!room) {
      throw new Error("Room not found");
    }

    return {
      roomId: room.roomId,
      name: room.name,
      host: room.host,
      participants: room.participants,
    };
  }
}

module.exports = new RoomService();
