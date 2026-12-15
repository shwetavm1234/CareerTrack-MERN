# CareerTrack — MERN Job Application Tracker

A full-stack, multi-user job application tracker built for the Frigga Cloud Software Developer Intern assessment.

## Assessment requirements mapped to this project

| Frigga Cloud requirement | Included |
|---|---|
| MongoDB, Express.js, React.js, Node.js | Yes — MongoDB/Mongoose, Express REST API, React/Vite, Node |
| Practical problem and user workflows | Job-search application tracking; register → login → manage applications |
| Functional React frontend | Yes — responsive dashboard, forms, search, filters, edit/delete, status updates |
| Node/Express APIs | Yes — authentication and application CRUD endpoints |
| MongoDB data storage | Yes — User and Application models |
| Validation and error handling | Yes — client and server validation, API error middleware |
| Structured, maintainable architecture | Yes — routes, controllers, models, middleware, components |
| Testing/debugging | API tests included; run and document actual test results before submission |
| Code0 usage | A report template is included. You must use the required Code0 VS Code extension yourself and fill in genuine activities/results. |
| Public GitHub repository and README | This README provides setup, architecture, features and submission checklist |

## Features

- User registration and login with hashed passwords and JWT authentication.
- Each user can access only their own applications.
- Add, view, edit, update status, search, filter and delete applications.
- Capture company, role, location, employment type, application date, job URL, status and notes.
- Dashboard cards and status breakdown update from saved records.
- Responsive layout for desktop, tablet and mobile.
- Input validation, duplicate-company/role warning, loading and error states.
- MongoDB persistence; no browser-only localStorage dependency.

## Technology stack

- Frontend: React 18, Vite, React Router, Axios, Recharts, Lucide React
- Backend: Node.js, Express.js
- Database: MongoDB with Mongoose
- Authentication/security: JSON Web Tokens, bcryptjs, Helmet, CORS, express-rate-limit
- Testing: Node test runner and Supertest

## Architecture

```text
CareerTrack_MERN/
├── client/                 # React application
│   └── src/
│       ├── components/     # Protected route, layout, reusable UI
│       ├── context/        # Authentication state
│       ├── pages/          # Login, Register, Dashboard
│       ├── services/       # Axios API client
│       └── styles/         # Responsive styling
└── server/
    ├── config/             # MongoDB connection
    ├── controllers/        # Request handlers
    ├── middleware/         # Auth and error handling
    ├── models/             # Mongoose schemas
    ├── routes/             # REST endpoints
    └── tests/              # API tests
```

## Prerequisites

- Node.js 18.18+ (or a current LTS release)
- npm
- MongoDB local service OR a MongoDB Atlas connection string
- VS Code
- Code0 VS Code extension: https://marketplace.visualstudio.com/items?itemName=frigga.code0

## Setup

### 1. Configure the backend

```bash
cd server
cp .env.example .env
npm install
```

Edit `server/.env` and set:
- `MONGODB_URI` to your local MongoDB URL or Atlas connection string.
- `JWT_SECRET` to a long, random secret (at least 32 characters).
- `CLIENT_URL` to `http://localhost:5173`.

### 2. Configure the frontend

Open a second terminal:

```bash
cd client
cp .env.example .env
npm install
```

### 3. Start MongoDB

If using local MongoDB, ensure the MongoDB service is running. If using Atlas, confirm your IP/network access and database user are configured.

### 4. Run the application

Terminal 1:

```bash
cd server
npm run dev
```

Terminal 2:

```bash
cd client
npm run dev
```

Open http://localhost:5173. Register a new account and begin adding applications.

Backend health endpoint: http://localhost:5000/api/health

## API endpoints

All application endpoints require `Authorization: Bearer <token>`.

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | API health |
| POST | `/api/auth/register` | Create account |
| POST | `/api/auth/login` | Login |
| GET | `/api/auth/me` | Current user |
| GET | `/api/applications` | List current user's applications |
| POST | `/api/applications` | Create application |
| GET | `/api/applications/:id` | Get one application |
| PUT | `/api/applications/:id` | Update application |
| DELETE | `/api/applications/:id` | Delete application |

Supported application statuses: `Applied`, `Assessment`, `Interview`, `Accepted`, `Rejected`, `On Hold`.

## Testing

```bash
cd server
npm install
npm test
```

Tests use an isolated MongoDB database when `TEST_MONGODB_URI` is configured. Do not claim tests passed until you have run them locally and checked the output.

## Code0 AI development activity report

The assessment explicitly asks for 3–5 real development activities completed with Code0. Use Code0 in VS Code during your own development, then replace the placeholders in [`CODE0_ACTIVITY_REPORT.md`](./CODE0_ACTIVITY_REPORT.md) with truthful prompts, what Code0 suggested, what you independently checked, and the final outcome. Do not submit invented activity records.

## Before GitHub submission

1. Run the frontend and backend locally.
2. Register two different users and verify each account sees only its own records.
3. Test add, edit, status change, search, filter and delete.
4. Run the API tests and record the actual result.
5. Add screenshots or a short demo video.
6. Complete `CODE0_ACTIVITY_REPORT.md` with 3–5 genuine Code0 activities.
7. Remove secrets from `.env`; commit only `.env.example`.
8. Create a **public** GitHub repository and push this project.
9. Include the repository URL and demo link in your submission email.

## Important notes

- This is a complete source-code starter for the assessment, not a deployed public website. You must configure MongoDB, install dependencies, run it, test it and deploy it if a live demo is required.
- Never commit `.env`, database credentials, JWT secrets or real user passwords.
## Screenshots

### Login Page
![Login Page](screenshots/Login%20page.jpeg)

### Registration Page
![Registration Page](screenshots/Registration%20page.jpeg)

### Dashboard
![Dashboard](screenshots/Dashboard.jpeg)

### Add Application
![Add Application](screenshots/add-application%20page.jpeg)

### Application Tracking
![Application Tracking](screenshots/application-tracking-page.jpeg)
