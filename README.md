# PAWLY (formerly PawSocial) 🐾

A high-fidelity, dual-sided pet walking platform engineered for real-time bookings, walker matching, and secure session management.

## 🚀 Architecture

- **Frontend:** React + Vite (Port 5173)
  - `framer-motion` for buttery smooth page transitions.
  - `sonner` for rich toast notifications.
  - Custom Skeleton loaders for premium data-fetching states.
- **Backend:** Node.js + Express (Port 4000)
  - RESTful API structured via Model-Route-Controller patterns.
  - Strict HTTP-Only Cookie implementation for secure JWT Authentication.
- **Database:** MongoDB Atlas instance.

## ⚙️ Running Locally

Because PAWLY uses a strict Next-Gen setup with Secure Cookies across ports, you must run **both** the backend and the frontend simultaneously.

### 1. Start the Backend API
Navigate to the root directory where the Node application lives:
```bash
# Install backend packages
npm install

# Start the Node.js Express server
npm start
```
*The backend runs on `http://localhost:4000` and connects to MongoDB automatically.*

### 2. Start the Frontend UI
Open a new terminal and navigate to the new React frontend folder:
```bash
cd frontend

# Install frontend packages
npm install

# Start the Vite development server
npm run dev
```
*The frontend runs on `http://localhost:5173`.*

> **Important:** Do not use `frontend-old`. That folder contains the legacy monolithic HTML version kept strictly for backup purposes.

## 🔒 Security
Authentication is handled strictly via 15-minute expiring access tokens and 7-day refresh tokens set in `HttpOnly; Path=/` cookies. The Vite UI uses `credentials: 'include'` on all `fetch` requests to communicate securely with the API.

## 👥 Roles
The platform currently supports dual-enrollment:
- **Pet Owner:** Manage pets, browse walkers, book sessions, and track walks.
- **Walker:** Manage schedule, view assigned bookings, and update sessions.
