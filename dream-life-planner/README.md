# 🌸 Dream Life Planner

A cute, premium, glassmorphism-styled personal life planner — track your wallet, income & expenses, short/long-term goals, diary entries, and calendar events, all in one beautiful pastel dashboard.

## ✨ Features

- **Dashboard** — welcome message, wallet balance, today's income/expense, savings, quick summary
- **Wallet** — set a starting balance; it updates automatically as you add income/expense
- **Income & Expense** — full add / edit / delete with amount, category, date, description
- **Analytics** — Chart.js powered daily / weekly / monthly expense charts + income vs expense
- **Goals** — short-term and long-term goals with auto-updating checklist progress bars
- **Diary** — write entries, pick a mood, upload photos, browse as pretty cards
- **Calendar** — add birthdays, festivals, meetings, exams, reminders & notes on a monthly grid
- **Profile** — change name, upload a profile photo, change password
- **Auth** — JWT-based signup / login, passwords hashed with bcrypt

## 🧱 Tech Stack

| Layer      | Tech |
|------------|------|
| Frontend   | HTML5, CSS3 (glassmorphism, pastel theme), vanilla JavaScript, Chart.js, Font Awesome |
| Backend    | Node.js, Express.js (MVC structure) |
| Database   | MongoDB + Mongoose |
| Auth       | JWT + bcrypt password hashing |
| File Uploads | Multer (profile photos, diary images) |

## 📁 Project Structure

```
dream-life-planner/
├── backend/
│   ├── config/db.js              # MongoDB connection
│   ├── models/                   # Mongoose schemas (User, Income, Expense, Goal, Diary, CalendarEvent)
│   ├── controllers/               # Business logic for each resource
│   ├── routes/                   # Express route definitions
│   ├── middleware/                # JWT auth guard + Multer upload config
│   ├── utils/generateToken.js     # JWT signing helper
│   ├── uploads/                  # Uploaded profile photos & diary images
│   ├── server.js                 # App entry point
│   ├── package.json
│   └── .env.example              # Copy to .env and fill in your values
│
└── frontend/
    ├── index.html                # Login
    ├── signup.html
    ├── dashboard.html
    ├── income.html
    ├── expense.html
    ├── analytics.html
    ├── goals.html
    ├── diary.html
    ├── calendar.html
    ├── profile.html
    ├── css/style.css             # Glassmorphism pastel theme
    └── js/
        ├── api.js                # Fetch wrapper + auth/session handling
        └── ui.js                 # Shared UI helpers (sidebar, toasts, formatting)
```

## 🚀 Getting Started

### 1. Backend setup

```bash
cd backend
npm install
cp .env.example .env
```

Edit `.env` and set your MongoDB connection string (local MongoDB or a free MongoDB Atlas cluster):

```
MONGO_URI=mongodb://127.0.0.1:27017/dream_life_planner
JWT_SECRET=some_long_random_string
PORT=5000
```

Start MongoDB locally (if using a local install), then run the server:

```bash
npm run dev     # with nodemon, auto-restarts on changes
# or
npm start
```

The API will be running at `http://localhost:5000`. Visit `http://localhost:5000/api/health` to confirm it's alive.

### 2. Frontend setup

The frontend is plain HTML/CSS/JS — no build step needed. Just serve the `frontend/` folder with any static server, for example:

```bash
cd frontend
npx serve .
# or open index.html directly, or use the VS Code "Live Server" extension
```

By default the frontend calls the API at `http://localhost:5000/api` (see `frontend/js/api.js` → `API_BASE_URL`). Update that constant if your backend runs elsewhere.

### 3. Use the app

1. Open the frontend in your browser → you'll land on the Login page.
2. Click "Create one" to sign up (set your starting wallet balance here).
3. You're in! Explore the Dashboard, add income/expense, set goals, write diary entries, and add calendar events.

## 🔐 API Overview

All routes below (except `/auth/signup` and `/auth/login`) require an `Authorization: Bearer <token>` header.

| Method | Route | Description |
|--------|-------|-------------|
| POST | `/api/auth/signup` | Create account |
| POST | `/api/auth/login` | Log in |
| GET  | `/api/auth/me` | Current user |
| PUT  | `/api/users/profile` | Update name / starting balance |
| PUT  | `/api/users/photo` | Upload profile photo |
| PUT  | `/api/users/password` | Change password |
| GET  | `/api/users/summary` | Wallet balance, today's income/expense, savings |
| GET/POST | `/api/income` | List / add income |
| PUT/DELETE | `/api/income/:id` | Edit / delete income |
| GET/POST | `/api/expense` | List / add expense |
| PUT/DELETE | `/api/expense/:id` | Edit / delete expense |
| GET/POST | `/api/goals` | List / create goals (`?type=short|long`) |
| PUT/DELETE | `/api/goals/:id` | Edit / delete a goal |
| POST | `/api/goals/:id/checklist` | Add a checklist item |
| PATCH | `/api/goals/:id/checklist/:itemId` | Toggle a checklist item (auto-updates progress) |
| GET/POST | `/api/diary` | List / add diary entries (multipart, field `images`) |
| PUT/DELETE | `/api/diary/:id` | Edit / delete a diary entry |
| GET/POST | `/api/calendar` | List / add calendar events |
| PUT/DELETE | `/api/calendar/:id` | Edit / delete an event |

## 🎨 Design

Pastel palette (pink, lavender, sky blue, white) with glassmorphism cards, rounded corners, soft shadows, and smooth hover animations — built to feel cute, calm, and premium at the same time. Fully responsive down to mobile, with a collapsible sidebar nav.

## 📝 Notes

- MongoDB collections are created automatically the first time each model is used (`users`, `incomes`, `expenses`, `goals`, `diaries`, `calendarevents`).
- Uploaded images are stored on disk under `backend/uploads/` and served at `/uploads/...`.
- For production, swap the hardcoded `API_BASE_URL` in `frontend/js/api.js` for your deployed backend URL, and set a strong, unique `JWT_SECRET`.
