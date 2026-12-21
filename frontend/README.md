# 🚗 Rahul Motors (By GLS Group) — Full-Stack Automotive Platform

A complete, production-ready full-stack web application built for **Rahul Motors**, a multi-brand automotive workshop, spare parts store, customization studio, and pre-owned car dealership based in **Palwal, Haryana**.

---

## ✨ Key Features

### 🛠️ Workshop Services & Auto Detailing
- **Car Repair & Maintenance:** Interactive service catalog with transparent inclusions and instant WhatsApp appointment booking.
- **Car Washing & Detailing:** Tabbed service selector (Exterior Foam Wash, Interior Deep Clean, Ceramic Coating) with a 6-step detailing workflow and package comparison.

### 🎨 Car Modification Studio & Live Configurator
- **Ready-Made Packages:** Curated upgrade packages (*Street Style, Interior Luxe, Sport Edition, Tech Upgrade, Signature Build*) with parts + labour breakdowns.
- **Interactive Custom Builder:** Select vehicle type (*Hatchback, Sedan, SUV, Luxury*), filter compatible accessories, and calculate real-time parts + installation labour estimates.
- **Dual Checkout Flow:** Dedicated Modification Checkout saving orders directly to MongoDB (`modificationorders`) alongside instant WhatsApp quote generation.

### ⚙️ Genuine Spare Parts Store & Cart
- **Catalog & Product Details:** Category filtering, live search, OEM specifications, compatibility checks, and related product suggestions.
- **Cart & Checkout:** Persistent shopping cart with Workshop Pickup / Local Delivery options and database order tracking (`spareorders`).

### 🚘 Pre-Owned & Rental Cars Marketplace
- **User Car Listings:** Authenticated vehicle owners can post their pre-owned cars with photo uploads powered by **Cloudinary** (auto-optimized `.webp` storage).
- **Owner-Only Controls:** Role-based authorization ensuring only the listing owner or workshop admin can delete a vehicle listing.
- **Search & Filters:** Filter pre-owned inventory by fuel type, maximum budget, model year, and price sorting.

### 🔐 Authentication & Security
- **JWT Role-Based Auth:** Secure Customer & Owner/Admin registration and login using `bcryptjs` password hashing and JSON Web Tokens.
- **Protected Routes:** Frontend route guards (`ProtectedRoute`) and Express middleware (`protect`) securing cart, checkout, order placement, and car listing endpoints.

---

## 🧰 Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React (Vite), React Router DOM (`React.lazy` & `Suspense`), Lucide Icons, Custom Responsive CSS |
| **Backend** | Node.js, Express.js, RESTful APIs, Multer |
| **Database** | MongoDB Atlas, Mongoose ODM |
| **Cloud Storage** | Cloudinary (`multer-storage-cloudinary` with automatic WebP optimization) |
| **Authentication** | JSON Web Tokens (JWT), bcryptjs |

---

## 📁 Project Structure

```text
rahul-motors-fullstack/
├── frontend/                 # React + Vite client application
│   ├── public/               # Static local automotive assets
│   └── src/
│       ├── components/       # Navbar, Footer, CartDrawer, ProtectedRoute
│       ├── context/          # CartContext state management
│       ├── data/             # Modular catalog & service data files
│       └── pages/            # Home, Services, Washing, Modification, SpareParts, UsedCars, RentalCars, Auth
└── backend/                  # Node.js + Express REST API
    ├── config/               # MongoDB connection setup
    ├── controllers/          # Auth & business logic
    ├── middleware/           # JWT verification middleware
    ├── models/               # Mongoose schemas (User, UsedCar, SpareOrder, ModificationOrder)
    ├── routes/               # Express API routes
    └── utils/                # Cloudinary & Multer configuration
```

---

## ⚙️ Local Setup & Installation

### 1. Clone the Repository
```bash
git clone https://github.com<your-username>/rahul-motors-fullstack.git
cd rahul-motors-fullstack
```

### 2. Backend Setup
```bash
cd backend
npm install
```
Create a `.env` file inside `backend/`:
```env
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_jwt_secret_key
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```
Start the backend server:
```bash
node server.js
```

### 3. Frontend Setup
```bash
cd ../frontend
npm install
npm run dev
```

---

## 🚀 Deployment Architecture
- **Frontend:** Hosted on **Vercel** with SPA rewrite rules (`vercel.json`) and route-based code splitting.
- **Backend:** Hosted on **Render** connected to **MongoDB Atlas** and **Cloudinary**.
