# Donation Inventory App

A simple **full-stack web application** for managing shelter donation inventory.  
Built with **React + TypeScript (frontend)** and **Node.js + Express + SQLite (backend)**.

---

## ✨ Features

- **Donation Input Form**: Add donor name, type of donation (money, food, clothing, other), amount or quantity, and date.
- **Donation List**: View all recorded donations in a table.
- **CRUD Support**: Edit and delete donations.
- **Persistence**: Data stored in SQLite through backend API.
- **Clean Fullstack Design**: Frontend fetches data only from backend (no local state as source of truth).

---

## 🛠 Tech Stack

- **Frontend**: React, TypeScript, Vite
- **Backend**: Node.js, Express, better-sqlite3
- **Database**: SQLite (file persistence)

---

## 🚀 Getting Started

### 1. Clone the repo
```bash
git clone https://github.com/your-username/donation-inventory.git
cd donation-inventory
```

### 2. Setup Backend (server)
```bash
Copy code
cd server
npm install
npm run dev
```

Server runs on: http://localhost:4000


### 3. Setup Frontend (client)
Open new terminal:

```bash
Copy code
cd client
npm install
npm run dev
```
Frontend runs on: http://localhost:5173


## API Endpoints
GET /api/donations → Get all donations

POST /api/donations → Add new donation

PUT /api/donations/:id → Update donation

DELETE /api/donations/:id → Delete donation

## Quick Test with curl
```bash
curl -X POST http://localhost:4000/api/donations \
  -H "Content-Type: application/json" \
  -d '{"name":"Amy","type":"money","amount":50,"date":"2025-01-01"}'

curl http://localhost:4000/api/donations
```

## Notes
Keep backend running (server) before starting frontend (client).

All data is persisted in donations.db (SQLite file).
