# 🚀 SETUP INSTRUCTIONS - SETA Task 3

## Prerequisites

Ensure you have the following installed on your system:

- **Node.js** (v18 or higher) - [Download here](https://nodejs.org/)
- **MongoDB** (local installation )
- **npm** (comes with Node.js) 

## 📋 Step-by-Step Setup

### Step 1: Clone the Repository

```bash
git clone https://github.com/DuyHoang190803/seta-test.git
cd seta-test/Task3
```

### Step 2: Database Setup

#### Option A: Import Demo Data (Recommended for Quick Testing)

1. **Install and open MongoDB Compass** - [Download here](https://www.mongodb.com/products/compass)

2. **Connect to your local MongoDB:**
   - Connection String: `mongodb://localhost:27017`
   - Click "Connect"

3. **Create Database and Import Demo Data:**
   - Click "Create Database" button
   - Database Name: `seta_task3`
   - Collection Name: `posts`
   - Click "Create Database"

4. **Import Demo Data:**
   - Navigate to the `posts` collection you just created
   - Click "ADD DATA" → "Import JSON or CSV file"
   - Select the `database_demo.json` file (located in Task3 folder)
   - Click "Import"

5. **Verify Import:**
   - You should see 100 demo posts in the collection
   - Perfect for testing pagination, search, and CRUD operations!
   - Ready to test the application with sample data!

#### Option B: Start with Empty Database
```bash
# Start MongoDB service
mongod

# The application will automatically create the database and collections when first accessed
```

### Step 3: Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Environment Configuration
# Note: .env file is already included for quick setup
# MongoDB connection: mongodb://localhost:27017/seta_task3
# If you need to modify settings, edit the .env file directly

# Start MongoDB (if using local installation)
mongod

# Start the backend server
npm start
```

**Backend will run on:** `http://localhost:3000`

### Step 4: Frontend Setup

Open a **new terminal window** and run:

```bash
# Navigate to frontend directory (from Task3 root)
cd frontend

# Install dependencies
npm install

# Environment Configuration
# Note: .env file is already included for quick setup
# API Base URL: http://localhost:3000
# API Version: v1
# If you need to modify settings, edit the .env file directly

# Option 1: Start development server (recommended for development)
npm run dev

# Option 2: Build and preview production version
npm run build
npm run preview
```

**Choose one option:**
- **Development:** Frontend will run on `http://localhost:5173`
- **Production Preview:** Frontend will run on `http://localhost:4173`

