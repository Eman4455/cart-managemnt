# Cart API — Node.js + TypeORM

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Configure `.env` with your PostgreSQL credentials:
   ```
   DB_HOST=localhost
   DB_PORT=5432
   DB_USERNAME=postgres
   DB_PASSWORD=postgres
   DB_NAME=cart_db
   PORT=3000
   ```

3. Create the database in PostgreSQL:
   ```sql
   CREATE DATABASE cart_db;
   ```

4. Start the server:
   ```bash
   npm run dev   # with nodemon
   npm start     # production
   ```

---

## Entities & Relationships

- **User** → has many **Products** (1-M)
- **User** → has many **Cart** items (1-M)
- **Cart** → links User + Product with a `quantity` field

---

## API Routes

### Users
| Method | Route | Description |
|--------|-------|-------------|
| POST | `/api/users` | Create a user |
| GET | `/api/users` | List all users |

### Products
| Method | Route | Description |
|--------|-------|-------------|
| POST | `/api/products` | Create a product (requires `userId`) |
| GET | `/api/products` | List all products |
| GET | `/api/products/user/:userId` | Get all products by a user |

### Cart
| Method | Route | Description |
|--------|-------|-------------|
| POST | `/api/cart` | Add product to user's cart |
| GET | `/api/cart/:userId` | Get all cart items + **total bill** |
| GET | `/api/cart/:userId/:productId` | Get specific product in cart |
| PUT | `/api/cart/:userId/:productId` | Update product quantity |
| DELETE | `/api/cart/:userId/:productId` | Remove product from cart |

---

## Example Requests

### Add product to cart
```json
POST /api/cart
{
  "userId": 1,
  "productId": 2,
  "quantity": 3
}
```

### Get cart with total bill
```
GET /api/cart/1
```
Response:
```json
{
  "user": { "id": 1, "name": "Alice", "email": "alice@example.com" },
  "cartItems": [...],
  "totalBill": "149.97"
}
```

### Update quantity
```json
PUT /api/cart/1/2
{ "quantity": 5 }
```
