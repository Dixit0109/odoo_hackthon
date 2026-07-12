# TransitOps - Smart Transport Operations Platform

TransitOps is a centralized platform for organizations to manage the complete lifecycle of their transport operations—from vehicle registration and driver management to dispatching, maintenance, fuel logging, and analytics. Built using the **MERN** stack (MongoDB, Express, React, Node.js).

## Prerequisites
To run this project on a new machine, you will need:
1. **Node.js** (v18+ recommended)
2. **MongoDB** installed and running locally, or a MongoDB Atlas cloud URI.

---

## 1. Backend Setup

Open a terminal and navigate to the `backend` directory:

```bash
cd backend
```

**Install dependencies:**
```bash
npm install
```

**Environment Variables:**
Create a `.env` file in the `backend` directory (if not already copied over) with the following contents:
```env
PORT=5050
MONGO_URI=mongodb://127.0.0.1:27017/transitops
JWT_SECRET=supersecret_hackathon_key_do_not_use_in_prod
```

**Seed the Database (Optional but recommended):**
Run the seeding script to populate the database with mock vehicles, drivers, trips, and admin users.
```bash
node seed.js
```

**Start the Server:**
```bash
node server.js
```
The backend will run at `http://localhost:5050`.

---

## 2. Frontend Setup

Open a *new* terminal window and navigate to the `frontend` directory:

```bash
cd frontend
```

**Install dependencies:**
```bash
npm install
```

**Start the Development Server:**
```bash
npm run dev
```
The frontend will run at `http://localhost:5173`.

---

## 3. Demo Accounts
If you ran the `seed.js` script in the backend setup, you can log in using the following accounts:

- **Fleet Manager:** `manager@test.com` | Password: `password123`
- **Safety Officer:** `safety@test.com` | Password: `password123`
- **Financial Analyst:** `finance@test.com` | Password: `password123`
- **Driver:** `driver@test.com` | Password: `password123`
