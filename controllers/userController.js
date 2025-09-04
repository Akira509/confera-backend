const userService = require("../services/userService");

class UserController {
  async register(req, res) {
    try {
      const result = await userService.registerUser(req.body);
      res.status(201).json({
        message: "User created successfully",
        ...result,
      });
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }

  async login(req, res) {
    try {
      const result = await userService.loginUser(req.body);
      res.json({
        message: "Login successful",
        ...result,
      });
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }
}

module.exports = new UserController();
