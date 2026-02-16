# 🔐 Secure Authentication API (OAuth 2.0)

A robust and production-ready authentication system built with Node.js and Express, featuring advanced security measures like IP Whitelisting, Rate Limiting, and Token Blacklisting.

## 🎥 Demo Video

Watch the complete project demonstration: [**View Demo Video**](https://drive.google.com/file/d/1fdpCCags98KxtoS48exWXt0V53VBloNo/view?usp=sharing)

## 🚀 Key Features

- **OAuth 2.0 Flow**: Secure Access & Refresh token system using JWT.
- **PostgreSQL Context**: Persistent storage for users with Prisma ORM.
- **Redis Integration**: High-performance rate limiting and token blacklisting (with in-memory fallback).
- **Security First**: 
  - **Rate Limiting**: Protects against brute-force (5 requests/min per IP).
  - **IP Whitelisting**: Restricted access to authorized clients only.
  - **Password Hashing**: Industry-standard encryption using `bcryptjs`.

---

## 🛠️ Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: PostgreSQL (Prisma ORM)
- **Caching/Security**: Redis
- **Security**: JWT, Bcrypt, Express-Rate-Limit

---

## 📥 Prerequisite Setup

Before starting, ensure you have the following installed on your Windows machine:

1. **PostgreSQL**: [Download here](https://www.postgresql.org/download/windows/)
2. **Redis**: [Download MSI here](https://github.com/tporadowski/redis/releases) (Ensure port 6379 is used).
3. **Node.js**: [Download here](https://nodejs.org/)

---

## ⚙️ Configuration & Installation

### 1. Clone & Install Dependencies
```bash
npm install
```

### 2. Configure Environment `.env`
Open the `.env` file and update your PostgreSQL credentials:
```env
DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@127.0.0.1:5432/auth_db?schema=public"
JWT_ACCESS_SECRET="your_secret_key"
JWT_REFRESH_SECRET="your_refresh_secret"
PORT=3000
```

### 3. Initialize Database
Run the Prisma migration to create your tables:
```bash
npx prisma migrate dev --name init
```

---

## 🚦 API Endpoints

| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Create a new user account | No (Rate Limited) |
| `POST` | `/api/auth/login` | Authenticate & get tokens | No (Rate Limited) |
| `GET` | `/api/auth/me` | Fetch your user profile | **Yes (Bearer Token)** |
| `POST` | `/api/auth/logout` | Invalidate tokens | **Yes (Bearer Token)** |

---

## 🧪 How to Verify (Test Output)

We have included an automated test script to verify all security layers.

1. **Start the Server**:
   ```bash
   npm run dev
   ```

2. **Run Automated Tests** (in a new terminal):
   ```bash
   node test-apis.js
   ```

### 📋 Expected Verification Result:
- ✅ **Registration**: Success (or User Exists)
- ✅ **Login**: Tokens Received
- ✅ **Rate Limiting**: Correctly blocks 6th attempt
- ✅ **Blacklisting**: Access denied after logout

---

## 📄 License
MIT License
