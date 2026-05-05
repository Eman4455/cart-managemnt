const { AppDataSource } = require("../data-source");

const getCartRepo = () => AppDataSource.getRepository("Cart");
const getUserRepo = () => AppDataSource.getRepository("User");
const getProductRepo = () => AppDataSource.getRepository("Product");

// POST /api/cart
// Body: { userId, productId, quantity }
const addToCart = async (req, res) => {
  try {
    const { userId, productId, quantity = 1 } = req.body;

    const user = await getUserRepo().findOneBy({ id: userId });
    if (!user) return res.status(404).json({ message: "User not found" });

    const product = await getProductRepo().findOneBy({ id: productId });
    if (!product) return res.status(404).json({ message: "Product not found" });

    // Check if product already in cart for this user
    let cartItem = await getCartRepo().findOne({
      where: { user: { id: userId }, product: { id: productId } },
      relations: ["user", "product"],
    });

    if (cartItem) {
      // Increment quantity if already exists
      cartItem.quantity += quantity;
      await getCartRepo().save(cartItem);
    } else {
      cartItem = getCartRepo().create({ user, product, quantity });
      await getCartRepo().save(cartItem);
    }

    return res.status(201).json({ message: "Product added to cart", cartItem });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

// GET /api/cart/:userId  — all items + total bill
const getCart = async (req, res) => {
  try {
    const { userId } = req.params;

    const user = await getUserRepo().findOneBy({ id: userId });
    if (!user) return res.status(404).json({ message: "User not found" });

    const cartItems = await getCartRepo().find({
      where: { user: { id: userId } },
      relations: ["product"],
    });

    const totalBill = cartItems.reduce((sum, item) => {
      return sum + parseFloat(item.product.price) * item.quantity;
    }, 0);

    return res.json({
      user: { id: user.id, name: user.name, email: user.email },
      cartItems,
      totalBill: totalBill.toFixed(2),
    });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

// GET /api/cart/:userId/:productId  — specific product in cart
const getCartItem = async (req, res) => {
  try {
    const { userId, productId } = req.params;

    const cartItem = await getCartRepo().findOne({
      where: { user: { id: userId }, product: { id: productId } },
      relations: ["user", "product"],
    });

    if (!cartItem)
      return res.status(404).json({ message: "Cart item not found" });

    return res.json(cartItem);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

// PUT /api/cart/:userId/:productId
// Body: { quantity }
const updateCartItem = async (req, res) => {
  try {
    const { userId, productId } = req.params;
    const { quantity } = req.body;

    if (!quantity || quantity < 1)
      return res.status(400).json({ message: "Quantity must be at least 1" });

    const cartItem = await getCartRepo().findOne({
      where: { user: { id: userId }, product: { id: productId } },
      relations: ["user", "product"],
    });

    if (!cartItem)
      return res.status(404).json({ message: "Cart item not found" });

    cartItem.quantity = quantity;
    await getCartRepo().save(cartItem);

    return res.json({ message: "Cart item updated", cartItem });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

// DELETE /api/cart/:userId/:productId
const removeFromCart = async (req, res) => {
  try {
    const { userId, productId } = req.params;

    const cartItem = await getCartRepo().findOne({
      where: { user: { id: userId }, product: { id: productId } },
      relations: ["user", "product"],
    });

    if (!cartItem)
      return res.status(404).json({ message: "Cart item not found" });

    await getCartRepo().remove(cartItem);

    return res.json({ message: "Product removed from cart" });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

module.exports = {
  addToCart,
  getCart,
  getCartItem,
  updateCartItem,
  removeFromCart,
};
