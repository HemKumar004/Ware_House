📦 Mini Warehouse Item Tracker

A full-stack warehouse management system built using React (Frontend) and Node.js + Express + MongoDB (Backend).
The system allows CRUD operations for items, LRU-based smart suggestions, JWT authentication, a dashboard with charts, and real-time low-quantity alerts.

🚀 Features
🔐 JWT Authentication

Users must log in using a JWT-based login system.

Token is stored in localStorage.

Protected routes require valid JWT.

📊 Dashboard

Displays:

Total Items

Low Stock Count

Recently Restocked Items

Pie Chart showing highest stock quantity items

🧠 Smart Suggestion Logic (LRU Based)

Every time a user updates an item, the item is added to the LRU Cache.

Recently updated items appear in the LRU History section.

Items with quantity < 10 automatically appear under Low Stock Alerts.

🎨 Creative Feature

A custom CSS-based Bar/Pie chart to show product category distribution without using Material UI / Bootstrap.

Fully responsive sidebar for navigation.

📁 Project Folder Structure
Frontend Structure
frontend/
├── public
│   └── index.html
│
├── src
│   ├── assets
│   │   └── (images / icons)
│   │
│   ├── components
│   │   ├── AddItem.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Home.jsx
│   │   ├── ItemsList.jsx
│   │   ├── Login.jsx
│   │   ├── LRUStats.jsx
│   │   ├── Sidebar.jsx
│   │   └── UpdateItem.jsx
│   │
│   ├── pages
│   │   └── (optional)
│   │
│   ├── stylesheets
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

Backend Structure
backend/
├── db/
│   └── connection.js           (MongoDB connection)
│
├── middleware/
│   └── authMiddleware.js       (JWT verification)
│
├── models/
│   └── Item.js                 (Mongoose schema)
│
├── routes/
│   ├── auth.js                 (Login API)
│   ├── items.js                (CRUD APIs for items)
│   └── lru.js                  (LRU cache suggestion API)
│
├── utils/
│   └── lruCache.js             (LRU cache logic)
│
├── server.js                   (Main Express server)
├── package.json
├── package-lock.json
└── .env                        (Environment variables)

🛠 Setup Instructions
1️⃣ Clone the Repository
git clone https://github.com/HemKumar004/Ware_House.git

2️⃣ Frontend Setup
cd frontend
npm install

React version used
"react": "^18.2.0"

React-DOM installation command
npm install react-dom

Run Frontend
npm run dev

3️⃣ Backend Setup
cd backend
npm install
node server.js


MongoDB connection is already written inside the code, so you do NOT need to mention the url in .env file.

🔑 Default Login Credentials
User ID: a
Password: a


These are used for JWT login.

🧠 Smart Suggestion Logic (LRU + Alerts)
🧠 Smart Suggestion Logic (LRU Based)

This project includes an LRU (Least Recently Used) Cache to track stock item usage patterns.

How it works:

Whenever you update an item, it is added to the LRU Cache history.

The most recently updated items stay at the top of the LRU list.

The least recently updated items move to the end.

When the cache reaches maximum size, it automatically removes the oldest item.

The frontend displays the Smart Suggestions section showing:

Recently updated items

Items to check for reorder

Quick access to frequently edited products

This provides intelligent insights based on user activity.
⚠️ Low Stock Alert (Smart Suggestion Feature)

The system automatically checks:

if quantity < 10 → show in LOW STOCK ALERT section


Displayed on the Home Page under:

🔴 Low Quantity Warnings

⚠️ Items that need immediate restock

📊 Home Page Pie Chart (High Stock Items)

The Home page displays a Pie Chart showing the items with highest stock quantity.

Logic:

Fetch all items from backend

Sort them in descending order by quantity

Select the top 5 items

Display them in a colorful pie chart

This helps quickly visualize strongest inventory items.

🔐 JWT Authentication Flow

User logs in with userid and password.

Backend checks credentials and generates a JWT.

Token is returned and stored in localStorage.

All protected routes include:

Authorization: Bearer <token>


authMiddleware.js validates token and allows access.

📸 UI Screenshots
Home
<img width="1895" height="1041" alt="image" src="https://github.com/user-attachments/assets/4327f046-9b69-4033-b101-ec24997fe659" />
ItemList
<img width="1649" height="823" alt="image" src="https://github.com/user-attachments/assets/cb547374-29a3-43d7-a449-ee763d0fb80d" />
AddItem
<img width="1900" height="1033" alt="image" src="https://github.com/user-attachments/assets/d05584dd-7ad1-4d32-97eb-780d4836b9ea" />
udated items
<img width="1919" height="981" alt="image" src="https://github.com/user-attachments/assets/23f63cbc-2ad5-4d69-b6fa-ee9ec269856b" />
LRU
<img width="1919" height="1024" alt="image" src="https://github.com/user-attachments/assets/6aaefa8f-3c4f-4bcc-af98-0696ac98ff95" />





