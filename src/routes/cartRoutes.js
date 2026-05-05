const express = require("express");
const router = express.Router();
const cartController = require("../controllers/cartController");

// POST   /api/cart              - Add product to user's cart
// GET    /api/cart/:userId       - Fetch all cart items for a user (with total bill)
// GET    /api/cart/:userId/:productId - Fetch specific product in user's cart
// PUT    /api/cart/:userId/:productId - Update quantity of a product in cart
// DELETE /api/cart/:userId/:productId - Remove specific product from cart

router.post("/", cartController.addToCart);
router.get("/:userId", cartController.getCart);
router.get("/:userId/:productId", cartController.getCartItem);
router.put("/:userId/:productId", cartController.updateCartItem);
router.delete("/:userId/:productId", cartController.removeFromCart);

module.exports = router;
