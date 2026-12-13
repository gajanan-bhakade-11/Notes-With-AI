# ExamNotes AI

ExamNotes AI is a web app for creating exam-focused and project notes with AI. It includes Google sign-in, generated diagrams, note history, PDF downloads, and credit purchases.

## Tech stack

- Frontend: React, Vite, Tailwind CSS
- Backend: Node.js, Express
- Database: MongoDB with Mongoose
- Authentication: Firebase Google sign-in and server-issued JWT cookies
- AI: Google Gemini API
- Payments: Stripe

## Requirements

- Node.js and npm
- A MongoDB connection string
- A Firebase project configured for Google Authentication
- A Gemini API key
- Stripe API credentials if you want to use credit purchases

## Configure environment variables

Create `client/.env`:

```env
VITE_FIREBASE_APIKEY=your_firebase_web_api_key
```

The Firebase project configuration is in `client/src/utils/firebase.js`. Enable Google as a sign-in provider in Firebase Authentication and add `localhost` to the authorized domains for local development.

Create `server/.env`:

```env
PORT=8000
MONGODB_URL=your_mongodb_connection_string
JWT_SECRET=use_a_long_random_secret
GEMINI_API_KEY=your_gemini_api_key
STRIPE_SECRET_KEY=your_stripe_secret_key
STRIPE_WEBHOOK_SECRET=your_stripe_webhook_secret
CLIENT_URL=http://localhost:5173
```

Keep `.env` files private. Do not commit API keys, database credentials, or signing secrets.

## Install and run

Open two PowerShell terminals from the project root.

Terminal 1 — backend:

```powershell
cd server
npm.cmd install
npm.cmd run dev
```

Terminal 2 — frontend:

```powershell
cd client
npm.cmd install
npm.cmd run dev
```

Open <http://localhost:5173>. The API runs at <http://localhost:8000>.

`npm.cmd` is used because some Windows PowerShell configurations block the `npm.ps1` script.

## Useful commands

Run these from the relevant `client` or `server` directory:

```powershell
npm.cmd run dev
```

Client production build and lint:

```powershell
cd client
npm.cmd run build
npm.cmd run lint
```
