ABCDE Ventures – Shopping Cart Application

This project is a full-stack e-commerce web application built as part of the ABCDE Ventures technical assignment. It implements a complete shopping flow:

User Registration → Login → Item Browsing → Cart → Order Placement

A key feature of this system is single-device login enforcement, which ensures that one user can only be logged in on one device at a time.

🚀 Features

User registration & secure authentication (JWT + bcrypt)

Single-device session enforcement

Product listing

Shopping cart per user

Order creation from cart

Order history

Responsive UI using Tailwind CSS

🔐 Single-Device Login Logic

Each user has a token field stored in the database.

When a user logs in:

A JWT token is generated

The token is saved in the user record

If a token already exists, login is blocked

If the user tries to log in from another device:

"You cannot login on another device."

When the user logs out:

The token is removed from the database

The user can log in again from any device

This guarantees only one active session per user at a time.

🧰 Tech Stack
Backend

Node.js

Express

MongoDB

Mongoose

JWT (jsonwebtoken)

bcryptjs

CORS

dotenv

Frontend

React (Vite)

Tailwind CSS

Axios

Lucide React Icons

📁 Project Structure
shopping-cart-app
│
├── backend
│   ├── models
│   │   ├── User.js
│   │   ├── Item.js
│   │   ├── Cart.js
│   │   └── Order.js
│   ├── middleware
│   │   └── auth.js
│   ├── routes
│   │   ├── userRoutes.js
│   │   ├── itemRoutes.js
│   │   ├── cartRoutes.js
│   │   └── orderRoutes.js
│   ├── server.js
│   └── .env
│
├── frontend
│   ├── src
│   │   ├── components
│   │   │   ├── Login.jsx
│   │   │   ├── ItemList.jsx
│   │   │   └── Navbar.jsx
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── tailwind.config.js

⚙️ How to Run the Project
1️⃣ Backend Setup
cd backend
npm install


Create a .env file:

MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key


Start the server:

node server.js

2️⃣ Frontend Setup
cd frontend
npm install
npm run dev


The frontend will run on:

http://localhost:5173

🧪 How to Test Single-Device Login

Register a new user

Log in from one browser → success

Try logging in from another browser or incognito → ❌ blocked

Logout from first session

Login again from any device → ✅ allowed

📦 API Overview
Method	Endpoint	Description
POST	/users	Register user
POST	/users/login	Login user
POST	/users/logout	Logout user
GET	/items	Fetch products
POST	/carts	Add to cart
POST	/orders	Place order
🧠 Why Single-Device Login?

This design prevents:

Account sharing

Duplicate orders from multiple sessions

Data inconsistencies between devices

It also improves security and session control.