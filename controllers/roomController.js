const roomService = require("../services/roomService");

class RoomController {
  async createRoom(req, res) {
    try {
      const result = await roomService.createRoom(req.body, req.user.username);
      res.status(201).json({
        message: "Room created successfully",
        room: result,
      });
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message });
    }
  }

  async joinRoom(req, res) {
    try {
      const { roomId } = req.params;
      const result = await roomService.joinRoom(roomId, req.user.username);
      res.json({
        message: "Joined room successfully",
        room: result,
      });
    } catch (error) {
      if (error.message === "Room not found") {
        return res.status(404).json({ message: error.message });
      }
      res.status(500).json({ message: "Server error", error: error.message });
    }
  }

  async getRoomInfo(req, res) {
    try {
      const { roomId } = req.params;
      const result = await roomService.getRoomInfo(roomId);
      res.json({
        room: result,
      });
    } catch (error) {
      if (error.message === "Room not found") {
        return res.status(404).json({ message: error.message });
      }
      res.status(500).json({ message: "Server error", error: error.message });
    }
  }
}

module.exports = new RoomController();
