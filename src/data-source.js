require("reflect-metadata");
const { DataSource } = require("typeorm");
const { User } = require("./entities/User");
const { Product } = require("./entities/Product");
const { Cart } = require("./entities/Cart");

const AppDataSource = new DataSource({
  type: "postgres",
  host: process.env.DB_HOST || "localhost",
  port: parseInt(process.env.DB_PORT) || 5432,
  username: process.env.DB_USERNAME || "postgres",
  password: process.env.DB_PASSWORD || "postgres",
  database: process.env.DB_NAME || "cart_db",
  synchronize: true, // auto-creates tables in dev
  logging: false,
  entities: [User, Product, Cart],
});

module.exports = { AppDataSource };
