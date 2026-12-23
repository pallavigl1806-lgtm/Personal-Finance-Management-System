# Personal Finance Management System

## Project Overview
The Personal Finance Management System is a MERN stack web application designed to help users manage their personal income, expenses and budgets. It provides a simple dashboard to monitor financial activities and understand spending patterns.

## Technologies Used
- Frontend: React.js, Vite, CSS
- Backend: Node.js, Express.js
- Database: MongoDB Atlas
- Authentication: JWT and bcryptjs
- Charts: Recharts
- API Testing: PowerShell

## Features
- User registration and login.
- Secure authentication using JWT.
- Dashboard displaying total income, expenses and balance.
- Add, view, update and delete transactions.
- Search and filter transactions.
- Monthly budget management.
- Reports with income and expense charts.
- Input validation and error handling.
- MongoDB database integration.

## Project Structure

```text
Personal-Finance-Management-System/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── utils/
│   │   ├── app.js
│   │   └── server.js
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── src/
│   └── package.json
├── docs/
└── README.md
```

## Installation and Setup

### 1. Clone Repository

```bash
git clone https://github.com/pallavigl1806-lgtm/Personal-Finance-Management-System.git
cd Personal-Finance-Management-System
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file using `.env.example` and configure:
- PORT
- MONGO_URI
- JWT_SECRET

Start backend:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173 in your browser.

## Testing

The following functionality has been tested:
- MongoDB Atlas connection.
- User login and JWT token generation.
- Adding transactions.
- Rejection of transactions with zero amount.
- Dashboard page.
- Transactions page.
- Budget page.
- Reports page and charts.

## Security
- Passwords are hashed using bcryptjs.
- JWT authentication protects user routes.
- Environment variables are used for sensitive configuration.
- `.env` files are excluded from Git.

## Future Enhancements
- Export financial reports.
- Advanced spending analytics.
- Transaction pagination.
- Additional budget management options.

## GitHub Repository

https://github.com/pallavigl1806-lgtm/Personal-Finance-Management-System
