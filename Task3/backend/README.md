# SETA Task 3 - Backend API

A  Node.js backend API built with Express, MongoDB, and ES6 modules for the SETA programming test.

## 🚀 Features

- **RESTful API** with Express.js
- **MongoDB** integration with Mongoose ODM
- **ES6 Modules** syntax throughout
- **Security middleware** (Helmet, CORS, Rate Limiting)
- **Comprehensive error handling**


## 🛠️ Installation

1. **Clone and navigate to the backend directory:**
   ```powershell
   cd Task3/backend
   ```

2. **Install dependencies:**
   ```powershell
   npm install
   ```

3. **Environment Configuration:**
   
   **⚠️ Note: The `.env` file is already included in this repository for quick setup and testing purposes.**
   
   The pre-configured `.env` file contains:
   - MongoDB connection to local database
   - CORS settings for frontend integration
   - Default port and host configurations
   
   If you need to modify any settings, you can edit the `.env` file directly or copy from `.env.example`:
   ```powershell
   cp .env.example .env
   ```

4. **Start MongoDB** (if running locally):
   ```powershell
   mongod
   ```
   
   Or use MongoDB Atlas cloud database by updating `MONGODB_URI` in `.env`

## ⚡ Quick Start

For immediate testing without configuration:

1. **Ensure MongoDB is running locally on default port (27017)**
2. **Run the commands:**
   ```powershell
   npm install
   npm start
   ```
3. **Backend will be available at:** `http://localhost:3000`

The application is pre-configured with sensible defaults and ready to run!

## 🚀 Running the Application

### Development Mode (with auto-restart):
```powershell
npm run dev
```

### Production Mode:
```powershell
npm start
```

The server will start at `http://localhost:3000`
