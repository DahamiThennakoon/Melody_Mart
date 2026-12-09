# 🎵 Melody Mart

A web application to **buy, sell and rent musical instruments**.

## Screenshots

| Home | Buy & Sell |
|---|---|
| ![Home](screenshots/home.png) | ![Buy and Sell](screenshots/buy-sell.png) |

| Rental Form | Admin Dashboard |
|---|---|
| ![Rental form](screenshots/rental.png) | ![Admin dashboard](screenshots/admin.png) |

### Mobile View

<img src="screenshots/mobile.png" alt="Mobile view" width="300">

## Features

- **Accounts:** register and log in. One account can both buy and sell
- **Instruments:** browse by category, filter by price and sort
- **Search:** search instruments from the header
- **Product details:** large photo, price and description
- **Buy & Sell:** list your own used instrument with a photo
- **My Listings:** edit or delete your own unsold listings
- **Rentals:** book by date, see booked dates, 30% advance, cancel a booking
- **Shopping:** wishlist, cart, checkout and order history
- **Card payments:** PayHere sandbox checkout for orders and rental advances, with payment status
- **Bank transfer:** upload a receipt, which the admin can view
- **Admin dashboard:** confirm or reject orders and rentals
- **Responsive design:** works on desktop and mobile

> **Note:** this is a university project. Card payments use the PayHere **sandbox** (test mode), so no real money is charged. The PayHere checkout works with the sandbox test cards. Updating the payment status to `paid` needs a public URL for PayHere's confirmation (see [Set up card payments](#4-set-up-card-payments-optional)) and has not been tested yet.

## Tech Stack

| Part | Technology |
|---|---|
| Frontend | React, TypeScript, Vite, Tailwind CSS, Lucide icons |
| Backend | Node.js, Express, TypeScript |
| Database | MongoDB, Mongoose |
| Security | JWT authentication, bcrypt password hashing |
| Payments | PayHere JavaScript SDK (sandbox) |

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

### 4. Set up card payments (optional)
The rest of the app works without this step.

1. Create an account at [PayHere Sandbox](https://sandbox.payhere.lk)
2. In **Integrations**, copy the **Merchant ID**
3. Add the domain `localhost`, wait for approval, then copy its **Merchant Secret**
4. Add these to `backend/.env`:
   ```
   PAYHERE_MERCHANT_ID=your_merchant_id
   PAYHERE_MERCHANT_SECRET=your_merchant_secret
   PUBLIC_API_URL=http://localhost:5000
   ```
5. PayHere cannot send payment results to `localhost`, so on its own the payment succeeds in the PayHere window but the status stays `unpaid`. To let the status change to `paid`, run `ngrok http 5000` and set `PUBLIC_API_URL` to the HTTPS address it shows. Stop ngrok after testing
6. Restart the backend

Use only the [PayHere test cards](https://support.payhere.lk/sandbox-and-testing). Never enter a real card, and never commit `backend/.env`.

### 5. Create an admin (optional)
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
| GET | `/api/instruments/mine` | User | My listings |
| PATCH | `/api/instruments/:id` | User | Edit my listing |
| DELETE | `/api/instruments/:id` | User | Delete my listing |
| GET | `/api/rentals/booked/:itemId` | Public | Booked dates of an item |
| POST | `/api/rentals` | User | Book a rental |
| GET | `/api/rentals/mine` | User | My rentals |
| PATCH | `/api/rentals/:id/cancel` | User | Cancel my rental |
| GET | `/api/rentals` | Admin | All rentals |
| POST | `/api/orders` | User | Place an order |
| GET | `/api/orders/sold` | Public | Keys of sold items |
| GET | `/api/orders/mine` | User | My orders |
| POST | `/api/payments/start` | User | Prepare a card payment for my order or rental |
| POST | `/api/payments/notify` | PayHere | Payment result (signature verified) |
| GET | `/api/admin/orders` | Admin | All orders |
| GET | `/api/admin/orders/:id/receipt` | Admin | Receipt of an order |
| PATCH | `/api/admin/orders/:id` | Admin | Confirm or cancel an order |
| GET | `/api/admin/rentals` | Admin | All rentals (NIC masked) |
| GET | `/api/admin/rentals/:id/receipt` | Admin | Receipt of a rental |
| PATCH | `/api/admin/rentals/:id` | Admin | Confirm or cancel a rental |

Protected endpoints need the header `Authorization: Bearer <token>`.

## Database

| Collection | Stores |
|---|---|
| `users` | Accounts and roles |
| `instruments` | Items listed by users |
| `rentals` | Rental bookings |
| `orders` | Checkout orders |

## Security

- Passwords are hashed with bcrypt
- JWT authentication, with admin-only routes
- Prices are calculated on the server
- Users can edit only their own listings
- Receipt files are checked for type and size
- Card details are entered in PayHere's window and are not stored by this app
- The PayHere Merchant Secret stays on the server
- Payment results are accepted only with a valid signature and matching amount

## Project Structure

```
Melody_Mart/
├── screenshots/    # Images used in this README
├── src/            # React frontend
│   ├── assets/
│   ├── components/
│   └── hooks/
├── backend/        # Express API
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   └── server.ts
└── README.md
```

## Future Improvements

- Test the `paid` status end to end with a public URL
- Rate limiting on login and stricter CORS
- Docker setup and CI pipeline
- Automated tests
- Deploy the application, so PayHere can confirm payments without ngrok

## Author

**Dahami Thennakoon**