# MERN Stack Product Dashboard

A complete full-stack web application built using the **MERN** stack (MongoDB, Express, React, Node.js). This project provides a simple, clean interface to view and manage a database of modern electronic devices.

## 📁 Folder Structure

```text
c:\Users\umesh\Documents\FSD-INTERNAL\
│
├── BACKEND/                  # Node.js + Express API
│   ├── .env                  # Environment variables (Port & Database URI)
│   ├── index.js              # Server entry point & DB connection
│   ├── package.json          # Backend dependencies
│   ├── productDB.json        # Initial JSON data payload injected on first startup
│   ├── models/
│   │   └── productModel.js   # Mongoose Database Schema mapping the JSON data
│   ├── controllers/
│   │   └── productController.js # Functions containing data fetching business logic
│   └── routes/
│       └── productRoutes.js  # Dedicated API Route URLs (GET, POST)
│
└── FRONTEND/                 # React UI (Vite Setup)
    ├── package.json          # Frontend dependencies
    ├── index.html            # Core HTML mapping
    ├── vite.config.js        # React/Vite development configuration
    └── src/
        ├── main.jsx          # React renderer 
        ├── App.jsx           # Main Parent Component handling state & API calls
        ├── index.css         # Global simple layout styles
        └── components/
            ├── ProductCard.jsx    # UI logic for an individual product visualization
            └── AddProductForm.jsx # Functional UI form capable of submitting JSON payloads
```
---

## 🏗️ How to Build from Scratch

If you want to recreate this project entirely from scratch, follow these commands step-by-step to generate the configuration files and `node_modules`.

### Step 1: Initialize the Backend
Create a `BACKEND` directory, generate the `package.json` file, and install required libraries.
```bash
# 1. Create and enter the backend folder
mkdir BACKEND
cd BACKEND

# 2. Create the package.json file automatically
npm init -y

# 3. Install backend components (Express, Mongoose for DB, CORS, Dotenv)
# This command automatically creates the 'node_modules' folder and 'package-lock.json'
npm install express mongoose cors dotenv
```
*Note: After this, you would create the `index.js`, `.env`, `routes`, `models`, and `controllers` files manually to set up your server logic as seen in the Folder Structure above.*

### Step 2: Initialize the Frontend (React via Vite)
Create a `FRONTEND` directory and bootstrap a fresh React site.
```bash
# 1. Provide an empty directory for the frontend and enter it
mkdir FRONTEND
cd FRONTEND

# 2. Use Vite to generate the React scaffold (package.json, index.html, App component, etc.)
npm create vite@latest . -- --template react

# 3. Install the default React dependencies (creates frontend 'node_modules')
npm install

# 4. Install additional tools for API requests (Axios)
npm install axios
```
*Note: After this setup, you replace the default `src/App.jsx` and styling with your custom application code.*

---

## 🚀 Running the Existing Project

If you have downloaded this code and the `node_modules` folders do *not* exist, you must install dependencies in both folders before starting. Make sure MongoDB is running locally.

### 1. Install Dependencies
Open a terminal and run `npm install` in both directories.
```bash
# Install backend
cd BACKEND
npm install

# In a separate terminal or after backend finishes:
cd ../FRONTEND
npm install
```

### 2. Start Both Servers
You must run both servers simultaneously in two different terminal windows.

**Terminal 1 (Backend):**
```bash
cd BACKEND
# Starts your API server on Port 5000
node index.js
```
*(You should see `Connected to MongoDB` and `Server running on port 5000`)*

**Terminal 2 (Frontend):**
```bash
cd FRONTEND
# Starts your React website
npm run dev
```
*(You will see a Local network link, typically `http://localhost:5173`)*

Once both are running, open your web browser and navigate strictly to `http://localhost:5173` to interact with the application.

---

## ⚠️ Troubleshooting Errors

#### 1. "Failed to fetch products. Is the backend running?"
**What it means:** The frontend React code is trying to talk to the backend, but the backend server is dead or unreachable.
**Fix:** Verify that you have your Terminal 1 active and running `node index.js`. Check that it says `Server running on port 5000`. 

#### 2. "MongoDB connection error" or "MongoTimeoutError"
**What it means:** The backend script cannot find a database at `mongodb://127.0.0.1:27017`.
**Fix:** Ensure your local MongoDB instance (or MongoDB Compass) is started. On Windows, search 'Services', look for `MongoDB Server`, and click 'Start'.

#### 3. "Address already in use EADDRINUSE :::5000"
**What it means:** There is another app already occupying port 5000. 
**Fix:** Open `BACKEND/.env` and change `PORT=5000` to `PORT=5001`. Then dynamically update the axios fetch URL inside `FRONTEND/src/App.jsx` from `http://localhost:5000` to `http://localhost:5001`.

#### 4. 'npm' is not recognized as an internal or external command 
**What it means:** Node.js is not installed or configured in your system paths.
**Fix:** Download the latest LTS stable release from nodejs.org, restart your computer, and try again.
