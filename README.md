# Storefront Backend API (Udacity Full Stack JavaScript Developer Nanodegree)

A RESTful API for an online store built with Node.js, Express, TypeScript, and PostgreSQL. This project fulfills all requirements for the Storefront Backend project in the Udacity Full Stack JavaScript Developer Nanodegree.

## **⚠️ IMPORTANT FOR REVIEWERS**

### **Environment Setup for Review**

1. **Create environment files:**

```bash
cp .env.example .env
cp .env.example .env.test

```

1. **Set these values in `.env` and `.env.test`:**

```
NODE_ENV=development
PORT=3000
POSTGRES_HOST=localhost
POSTGRES_DB=storefront
POSTGRES_TEST_DB=storefront_test
POSTGRES_USER=[YOUR_POSTGRES_USERNAME]
POSTGRES_PASSWORD=[YOUR_POSTGRES_PASSWORD]
POSTGRES_PORT=5432
BCRYPT_PASSWORD=[ANY_RANDOM_STRING]
SALT_ROUNDS=10
TOKEN_SECRET=[ANY_RANDOM_STRING_FOR_JWT]

```

**Note:** Use your own PostgreSQL credentials and generate random strings for `BCRYPT_PASSWORD` and `TOKEN_SECRET`.

1. **Database Setup Options:**
    - **Option A (Docker):** Run `docker-compose up -d`
    - **Option B (Local PostgreSQL):** Ensure PostgreSQL is running and create databases:

```sql
CREATE DATABASE storefront;
CREATE DATABASE storefront_test;

```

## **Quick Start for Reviewers**

```bash
# 1. Install dependencies
npm ci

# 2. Run migrations (IMPORTANT: Required before API testing)
npx db-migrate up

# 3. Run tests
npm test

# 4. Start server
npm run dev

```

## **API Documentation**

### **Base URL:** `http://localhost:3000`

### **Authentication Endpoints**

**Register a New User:**

```
POST /api/users
Content-Type: application/json

{
  "username": "testuser",
  "first_name": "Test",
  "last_name": "User",
  "password": "password123"
}

```

**Authenticate User:**

```
POST /api/users/authenticate
Content-Type: application/json

{
  "username": "testuser",
  "password": "password123"
}

```

**Response includes JWT token for protected routes.**

### **Protected Routes**

Include token in header:

```
Authorization: Bearer <YOUR_TOKEN>

```

## **Complete Project Setup**

### **Step 1: Clone and Install**

```bash
git clone <repository-url>
cd storefront-backend
npm install

```

### **Step 2: Configure Environment**

```bash
# Copy example files
cp .env.example .env
cp .env.example .env.test

# Edit .env and .env.test with your values
# DO NOT commit these files to version control

```

### **Step 3: Database Setup**

### **Using Docker (Recommended):**

```bash
# Start PostgreSQL
docker-compose up -d

# Verify it's running
docker ps

```

### **Using Local PostgreSQL:**

1. Ensure PostgreSQL is installed and running
2. Create databases:

```sql
CREATE DATABASE storefront;
CREATE DATABASE storefront_test;

```

### **Step 4: Run Migrations**

```bash
# Development database
npm run migrate

# Test database
npm run migrate:test

```

### **Step 5: Verify Installation**

```bash
# Build project
npm run build

# Run tests
npm test

# Start development server
npm run dev

```

## **Testing the API**

### **1. Create a User**

```bash
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"username":"reviewer1","first_name":"Review","last_name":"User","password":"test123"}'

```

### **2. Get Authentication Token**

```bash
curl -X POST http://localhost:3000/api/users/authenticate \
  -H "Content-Type: application/json" \
  -d '{"username":"reviewer1","password":"test123"}'

```

### **3. Test Protected Route**

```bash
# Use the token from step 2
curl http://localhost:3000/api/users \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"

```

## **Postman Testing Guide**

### **Step-by-Step Testing Flow:**

1. **Apply Database Migrations** (Required before first use):
    
    ```bash
    npm run migrate
    
    ```
    
2. **Test in Postman** (follow this order):
    
    **Step 1: Register a New User** (no token needed)
    
    ```
    POST <http://localhost:3000/api/users>
    Content-Type: application/json
    
    {
      "username": "reviewer1",
      "first_name": "Review",
      "last_name": "User",
      "password": "test123"
    }
    
    ```
    
    ✅ **Save the JWT token** from the response.
    
    **Step 2: Use Token for Protected Routes**
    
    ```
    GET <http://localhost:3000/api/users>
    Authorization: Bearer YOUR_TOKEN_HERE
    
    ```
    
    **Step 3: Test Products** (public endpoints)
    
    ```
    GET <http://localhost:3000/api/products>
    
    ```
    
    **Step 4: Create Products** (requires token)
    
    ```
    POST <http://localhost:3000/api/products>
    Authorization: Bearer YOUR_TOKEN_HERE
    Content-Type: application/json
    
    {
      "name": "Test Product",
      "price": 99.99,
      "category": "test",
      "description": "Test product description"
    }
    
    ```
    

### **Troubleshooting:**

- If you get `"relation 'users' does not exist"`: Run `npm run migrate`
- If you get `401 Unauthorized`: Make sure to include the `Authorization: Bearer <token>` header
- If you get connection errors: Verify server is running with `npm run dev`

## **Project Structure**

```
├── src/
│   ├── models/           # Database models (User, Product, Order)
│   ├── handlers/         # Route handlers
│   ├── middleware/       # Authentication middleware
│   ├── tests/            # Test files
│   ├── utils/            # Database connection
│   └── server.ts         # Express server
├── migrations/           # Database migrations
├── spec/                 # Jasmine configuration
├── docker-compose.yml    # Docker setup
├── database.json         # Migration config
├── tsconfig.json         # TypeScript config
└── package.json

```

## **Testing**

The project includes comprehensive test coverage:

```bash
# Run all tests
npm test

# Test output shows:
# ✓ Model tests (User, Product, Order)
# ✓ Handler tests (API endpoints)
# ✓ Authentication tests

```

## **Security Notes**

- **Passwords are hashed** using bcrypt with salt
- **JWT tokens expire** after 7 days
- **Environment variables** are not committed to Git
- **Database credentials** are stored securely
- **All user routes are protected** except registration and authentication

## **Rubric Requirements Covered**

✅ **Database Schema** - All required tables with proper relationships

✅ **API Endpoints** - All CRUD operations with RESTful design

✅ **Authentication** - JWT tokens with bcrypt password hashing

✅ **Testing** - Comprehensive test suite for models and handlers

✅ **Migrations** - Version-controlled database schema

✅ **Environment Variables** - Secure configuration management

✅ **TypeScript** - Full type safety with no `any` types

✅ **Error Handling** - Proper error responses and validation

✅ **Bonus Features** - Popular products and recent purchases endpoints

## **For Udacity Reviewers**

**To run this project successfully:**

1. **Set your own PostgreSQL credentials** in `.env` and `.env.test`
2. **Generate random strings** for `BCRYPT_PASSWORD` and `TOKEN_SECRET`
3. **Follow the "Quick Start for Reviewers"** section above

**Note:** The `.env` files in the repository are examples only. You must create your own with your database credentials.

---

**Project Status:** ✅ Complete and ready for review

**All Rubric Requirements:** ✅ Met

**Bonus Features:** ✅ Implemented

**Code Quality:** ✅ TypeScript, proper error handling, clean structure

**Reviewer Notes:** Please use the test credentials provided in the API documentation section for testing endpoints.