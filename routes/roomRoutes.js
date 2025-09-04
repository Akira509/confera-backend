const express = require("express");
const roomController = require("../controllers/roomController");
const authenticateToken = require("../middleware/auth");

const router = express.Router();

// All room routes require authentication
router.use(authenticateToken);

// Create room
router.post("/", roomController.createRoom);

// Join room
router.post("/:roomId/join", roomController.joinRoom);

// Get room info
router.get("/:roomId", roomController.getRoomInfo);

module.exports = router;
