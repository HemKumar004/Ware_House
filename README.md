📦 Mini Warehouse Item Tracker

A full-stack warehouse management system built using React (Vite) for the frontend and Node.js + Express + MongoDB for the backend.

The project provides CRUD operations, stock monitoring, LRU-based Smart Suggestions, and a dashboard with visual insights.

🚀 Tech Stack
Frontend

React v18

React DOM

Vite

CSS (no Bootstrap, no Material UI)

React Chart.js 2 (for Pie Charts)

Backend

Node.js + Express.js

MongoDB + Mongoose

JSON Web Token (JWT)

Custom LRU Cache Logic

📁 Folder Structure
Frontend
frontend/
├── public
│   └── index.html
│
├── src
│   ├── assets/
│   │   └── (images, icons)
│   │
│   ├── components/
│   │   ├── AddItem.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Home.jsx
│   │   ├── ItemsList.jsx
│   │   ├── Login.jsx
│   │   ├── LRUStats.jsx
│   │   ├── Sidebar.jsx
│   │   └── UpdateItem.jsx
│   │
│   ├── pages/
│   │   └── (optional routing pages)
│   │
│   ├── stylesheets/
│   │   ├── AddItem.css
│   │   ├── Dashboard.css
│   │   ├── Home.css
│   │   ├── ItemsList.css
│   │   ├── Login.css
│   │   ├── LRUStats.css
│   │   ├── Sidebar.css
│   │   └── UpdateItem.css
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── ProtectedRoute.jsx
│
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md

Backend
backend/
├── db/
│   └── connection.js            (MongoDB connection)
│
├── middleware/
│   └── authMiddleware.js        (JWT verification)
│
├── models/
│   └── Item.js                  (Mongoose schema)
│
├── routes/
│   ├── auth.js                  (Login API)
│   ├── items.js                 (CRUD APIs for items)
│   └── lru.js                   (LRU cache suggestion API)
│
├── utils/
│   └── lruCache.js              (LRU cache logic)
│
├── server.js                    (Main Express server)
├── package.json
├── package-lock.json
└── .env                         (Environment variables)

⚙️ Setup Instructions
Frontend Setup
cd frontend
npm install

Install React + React DOM
npm install react react-dom

Run the frontend
npm run dev

Backend Setup
cd backend
npm install
node server.js

🧠 Smart Suggestion Logic (LRU-Based)

Your Smart Suggestion system uses an LRU Cache (Least Recently Used) approach to track recently updated items.

✅ How it works:

Whenever a user updates stock quantity, the item is added to the LRU cache.

The LRU cache stores a limited history (example: last 5 updated items).

Most recently updated items appear first in the Smart Suggestion panel.

If the cache is full, the oldest entry is automatically removed.

The LRU suggestion endpoint (/lru/suggestions) provides the ordered list to the frontend.

🧰 Purpose:

Helps warehouse managers see which items were updated recently.

Useful for tracking frequently changing stock.

⚠️ Low Stock Alerts (Smart Auto Detection)

The system automatically checks:

if (item.quantity < 10)


Then the item is:

Added to Low Stock Alert

Displayed on the Home Page

Highlighted in red inside the dashboard

This happens automatically whenever:

Items are created

Items are updated

Dashboard reloads

📊 High Stock Quantity Pie Chart (Home Page)

In the dashboard (Home Page):

Items with highest quantities are used to build a Pie Chart.

Chart.js visualizes:

Item names

Their available stock

Helps quickly identify which items have maximum inventory.

✨ Creative Feature (You Mentioned)
LRU Smart Suggestion Panel

You added a special UI component that displays:

Recently updated items

Ordered by most recent → least recent

Powered by LRU logic on the backend

This makes your application smarter than a normal CRUD system.

📸 (Optional) Screenshots

You can insert images like this:

![Dashboard Screenshot](./src/assets/dashboard.png)
