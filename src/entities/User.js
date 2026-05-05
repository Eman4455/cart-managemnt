const { EntitySchema } = require("typeorm");

const User = new EntitySchema({
  name: "User",
  tableName: "users",
  columns: {
    id: {
      primary: true,
      type: "int",
      generated: true,
    },
    name: {
      type: "varchar",
    },
    email: {
      type: "varchar",
      unique: true,
    },
  },
  relations: {
    products: {
      type: "one-to-many",
      target: "Product",
      inverseSide: "user",
      cascade: true,
    },
    cartItems: {
      type: "one-to-many",
      target: "Cart",
      inverseSide: "user",
      cascade: true,
    },
  },
});

module.exports = { User };
