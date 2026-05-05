const express = require("express");
const router = express.Router();
const { AppDataSource } = require("../data-source");

// POST /api/users - create a user
router.post("/", async (req, res) => {
  try {
    const { name, email } = req.body;
    const repo = AppDataSource.getRepository("User");
    const user = repo.create({ name, email });
    await repo.save(user);
    res.status(201).json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/users - list all users
router.get("/", async (req, res) => {
  try {
    const users = await AppDataSource.getRepository("User").find();
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
