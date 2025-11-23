# HRMS Fullstack Project
Minimal Human Resource Management System (HRMS) - Node.js + Express backend, React frontend, PostgreSQL via Sequelize.

## Features
- User (organisation) signup/login (JWT)
- Employee CRUD
- Team CRUD
- Employee-Team many-to-many
- Audit logging of all actions to `backend/logs/audit.log`

## Setup (quick)
### Backend
1. `cd backend`
2. copy `.env.example` to `.env` and set DATABASE_URL, JWT_SECRET
3. `npm install`
4. `node index.js` (or `npm run dev` with nodemon)

### Frontend
1. `cd frontend`
2. `npm install`
3. `npm start`

The backend runs on port 4000 and frontend on 3000 by default.
