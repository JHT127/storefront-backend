# REQUIREMENTS

This file documents the required REST endpoints and database schema for the Storefront API.

## API Routes

Users
- `GET /api/users` — list users (protected)
- `GET /api/users/:id` — get user by id (protected)
- `POST /api/users` — create a new user (returns `{ user, token }`)
- `POST /api/users/authenticate` — authenticate a user (returns `{ user, token }`)
- `DELETE /api/users/:id` — delete a user (protected)

Products
- `GET /api/products` — list products
- `GET /api/products/:id` — get a product
- `POST /api/products` — create a product (protected)
- `PUT /api/products/:id` — update a product (protected)
- `DELETE /api/products/:id` — delete a product (protected)
- `GET /api/products/category/:category` — list products by category

Orders
- `GET /api/orders` — list orders (protected)
- `GET /api/orders/:id` — get an order with products (protected)
- `POST /api/orders` — create an order (protected)
- `POST /api/orders/:id/products` — add product to order (protected)
- `PUT /api/orders/:id/status` — update order status (protected)

## Database Schema (high level)

Users table (`users`)
- `id` SERIAL PRIMARY KEY
- `username` VARCHAR UNIQUE
- `first_name` VARCHAR
- `last_name` VARCHAR
- `password_digest` TEXT
- `created_at` TIMESTAMP
- `updated_at` TIMESTAMP

Products table (`products`)
- `id` SERIAL PRIMARY KEY
- `name` VARCHAR
- `price` NUMERIC
- `category` VARCHAR
- `description` TEXT
- `created_at` TIMESTAMP
- `updated_at` TIMESTAMP

Orders table (`orders`)
- `id` SERIAL PRIMARY KEY
- `user_id` INTEGER REFERENCES `users(id)` ON DELETE CASCADE
- `status` VARCHAR (e.g., 'active' or 'completed')
- `created_at` TIMESTAMP
- `updated_at` TIMESTAMP

OrderProducts table (`order_products`)
- `id` SERIAL PRIMARY KEY
- `order_id` INTEGER REFERENCES `orders(id)`
- `product_id` INTEGER REFERENCES `products(id)`
- `quantity` INTEGER
- `created_at` TIMESTAMP

## Notes

- Passwords are hashed using `bcrypt` with a salt from `BCRYPT_PASSWORD` and `SALT_ROUNDS`.
- JWT tokens are created with `TOKEN_SECRET` and expected in `Authorization: Bearer <token>`.
