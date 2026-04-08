# AuraShopping 🛍️

AuraShopping is a full-stack e-commerce application with a modular architecture consisting of a Client frontend, an Admin dashboard, and a robust Backend server.

## 🏗️ Project Structure

- `admin/`: Admin platform for managing products, orders, and users (React/Vite).
- `client/`: Customer-facing storefront (React/Vite).
- `server/`: Node.js Express API and database management.

## 🚀 Getting Started

### Prerequisites

- Node.js (v18+)
- MongoDB (Local or Atlas)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/aurashopping.git
   ```

2. Install dependencies for each part:
   ```bash
   # Admin
   cd admin && npm install
   
   # Client
   cd client && npm install
   
   # Server
   cd server && npm install
   ```

3. Setup Environment Variables:
   - Copy `.env.example` to `.env` in `admin/`, `client/`, and `server/` folders.
   - Update the values with your local configurations (specifically `MONGO_URI` and `JWT_SECRET`).

### Running the Project

#### Start the Backend Server:
```bash
cd server
npm run dev
```

#### Start the Client Storefront:
```bash
cd client
npm run dev
```

#### Start the Admin Dashboard:
```bash
cd admin
npm run dev
```

## 🛠️ Tech Stack

- **Frontend:** React, Vite, Tailwind CSS
- **Backend:** Node.js, Express.js
- **Database:** MongoDB
- **Authentication:** JWT

---
*Created with ❤️ for AuraShopping*
