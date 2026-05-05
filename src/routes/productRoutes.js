const express = require("express");
const router = express.Router();
const { AppDataSource } = require("../data-source");

// POST /api/products - create a product (belongs to a user)
// Body: { name, price, description, userId }
router.post("/", async (req, res) => {
  try {
    const { name, price, description, userId } = req.body;
    const userRepo = AppDataSource.getRepository("User");
    const productRepo = AppDataSource.getRepository("Product");

    const user = await userRepo.findOneBy({ id: userId });
    if (!user) return res.status(404).json({ message: "User not found" });

    const product = productRepo.create({ name, price, description, user });
    await productRepo.save(product);
    res.status(201).json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/products - list all products
router.get("/", async (req, res) => {
  try {
    const products = await AppDataSource.getRepository("Product").find({
      relations: ["user"],
    });
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/products/user/:userId - get all products by a specific user (1-M)
router.get("/user/:userId", async (req, res) => {
  try {
    const products = await AppDataSource.getRepository("Product").find({
      where: { user: { id: req.params.userId } },
      relations: ["user"],
    });
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
