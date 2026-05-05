const { EntitySchema } = require("typeorm");

// 1-M: One User has many Products
const Product = new EntitySchema({
  name: "Product",
  tableName: "products",
  columns: {
    id: {
      primary: true,
      type: "int",
      generated: true,
    },
    name: {
      type: "varchar",
    },
    price: {
      type: "decimal",
      precision: 10,
      scale: 2,
    },
    description: {
      type: "text",
      nullable: true,
    },
  },
  relations: {
    user: {
      type: "many-to-one",
      target: "User",
      joinColumn: true,
      nullable: false,
    },
  },
});

module.exports = { Product };
