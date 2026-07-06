# Aditya Chavan — Portfolio

A full-stack personal portfolio website built with **React + Vite** (frontend), **Node.js + Express** (backend), and **MySQL** (database).

```
portfolioADITYA/
├── frontend/    ← React + Vite app (UI)
├── backend/     ← Node.js + Express REST API
└── database/    ← MySQL schema & seed data
```

---

## Quick Start

### 1. Database
```bash
# Import the schema (creates portfolio_db + contacts table)
mysql -u root -p < database/schema.sql

# (Optional) Load sample data
mysql -u root -p portfolio_db < database/seed.sql
```

### 2. Backend
```bash
cd backend
npm install

# Set your MySQL credentials
# Edit .env → set DB_PASSWORD=your_mysql_password

npm run dev        # starts on http://localhost:5000
```

### 3. Frontend
```bash
cd frontend
npm install
npm run dev        # starts on http://localhost:3000
```

Open **http://localhost:3000** — the portfolio is live!

---

## API Endpoints

| Method | Endpoint        | Description                    |
|--------|-----------------|--------------------------------|
| POST   | `/api/contact`  | Submit a contact form message  |
| GET    | `/api/contact`  | List recent messages (testing) |
| GET    | `/api/health`   | Server health check            |

### POST `/api/contact` — Request body
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+91 98765 43210",
  "message": "Hello Aditya!"
}
```

---

## Tech Stack

| Layer    | Technology                            |
|----------|---------------------------------------|
| Frontend | React 19, Vite 8, Framer Motion, Tailwind CSS |
| Backend  | Node.js, Express 4, express-validator |
| Database | MySQL 8, mysql2 (promise pool)        |
