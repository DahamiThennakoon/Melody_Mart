# 🎵 Melody Mart

A web application to **buy, sell and rent musical instruments**.

## Features

- **Accounts:** register and log in. One account can both buy and sell
- **Instruments:** browse by category, search, filter by price and sort
- **Buy & Sell:** list your own used instrument with a photo
- **Rentals:** book by date, see booked dates, 30% advance, cancel a booking
- **Shopping:** wishlist, cart, checkout and order history
- **Admin dashboard:** confirm or reject orders and rentals

> **Note:** payments are in demo mode. No real money is charged.

## Tech Stack

| Part | Technology |
|---|---|
| Frontend | React, TypeScript, Vite, Tailwind CSS, Lucide icons |
| Backend | Node.js, Express, TypeScript |
| Database | MongoDB, Mongoose |
| Security | JWT authentication, bcrypt password hashing |

## Getting Started

### Requirements
- Node.js
- MongoDB Community Server (running locally)
- Git

### 1. Clone the project
```bash
git clone https://github.com/DahamiThennakoon/Melody_Mart.git
cd Melody_Mart
```

### 2. Set up the backend
```bash
cd backend
npm install
```

Copy `backend/.env.example` to `backend/.env`, then set your own `JWT_SECRET`.
You can generate one with:
```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

Start the server:
```bash
npx tsx watch server.ts
```
The API runs on `http://localhost:5000`.

### 3. Start the frontend
Open a second terminal in the project root:
```bash
npm install
npm run dev
```
Open the address shown in the terminal (usually `http://localhost:5173`).

### 4. Create an admin (optional)
1. Register a normal account in the app
2. In MongoDB Compass, open `melodymart` → `users`
3. Change that user's `role` from `user` to `admin`
4. Log out and log in again

## API Endpoints

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/api/auth/register` | Public | Create an account |
| POST | `/api/auth/login` | Public | Log in and get a token |
| GET | `/api/instruments` | Public | List instruments |
| POST | `/api/instruments` | User | List an instrument for sale |
| GET | `/api/rentals/booked/:itemId` | Public | Booked dates of an item |
| POST | `/api/rentals` | User | Book a rental |
| GET | `/api/rentals/mine` | User | My rentals |
| PATCH | `/api/rentals/:id/cancel` | User | Cancel my rental |
| GET | `/api/rentals` | Admin | All rentals |
| POST | `/api/orders` | User | Place an order |
| GET | `/api/orders/sold` | Public | Keys of sold items |
| GET | `/api/orders/mine` | User | My orders |
| GET | `/api/admin/orders` | Admin | All orders |
| GET | `/api/admin/rentals` | Admin | All rentals (NIC masked) |
| PATCH | `/api/admin/orders/:id` | Admin | Confirm or cancel an order |
| PATCH | `/api/admin/rentals/:id` | Admin | Confirm or cancel a rental |

Protected endpoints need the header `Authorization: Bearer <token>`.

## Project Structure

```
Melody_Mart/
├── src/            # React frontend
│   ├── assets/
│   ├── components/
│   └── hooks/
├── backend/        # Express API
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   └── server.ts
└── README.md
```

## Future Improvements

- Online card payments (PayHere sandbox)
- Edit and delete my listings
- Upload bank transfer receipts
- Product details page
- Deploy the application

## Author

**Dahami Thennakoon**
