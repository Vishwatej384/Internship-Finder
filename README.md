# Internship Finder (MERN Stack)

A full-stack MERN (MongoDB, Express, React, Node.js) application for creating, managing, and browsing internship listings. This repository contains a clean starter implementation demonstrating REST APIs, a React frontend, and deployment guidance.

---

## ✨ Features

- **Backend (Node + Express)**
  - CRUD REST API for internships
  - MongoDB + Mongoose integration with schema validation
  - Text-search support for quick searching of listings
  - MVC-style folder structure (models → controllers → routes)
  - Centralized error-handling middleware

- **Frontend (React)**
  - Pages for listing, creating, editing, and viewing internships
  - Axios-based API client with a small API helper layer
  - Component-driven UI for easy reuse and testing

- **Workflow & Tooling**
  - Postman for API testing
  - GitHub for version control and CI/CD
  - Render (or similar) for deployment
  - MongoDB Atlas for cloud database hosting

---

## 📂 Recommended Project Structure

\`\`\`
internship-finder/
│
├── backend/               # Express REST API
│   ├── config/            # DB connection and environment
│   ├── controllers/       # Request handlers
│   ├── models/            # Mongoose schemas
│   ├── routes/            # API route definitions
│   └── server.js          # Backend entry point
│
└── frontend/              # React application
    ├── public/            # Static files
    └── src/
        ├── api/           # Axios client and endpoints
        ├── components/    # Reusable UI components
        └── pages/         # App pages and routing
\`\`\`

---

## 🧰 Tech Stack

- **Frontend:** React, Axios
- **Backend:** Node.js, Express, Mongoose
- **Database:** MongoDB Atlas
- **Deployment:** Render (or Vercel/Netlify for frontend)
- **Testing:** Postman

---

## 🚀 Getting Started

Follow these steps to run the app locally.

1. Clone the repository

\`\`\`bash
git clone https://github.com/<your-username>/internship-finder.git
cd internship-finder
\`\`\`

2. Backend setup

\`\`\`bash
cd backend
npm install

# create a .env file with the following values:
# MONGO_URI=<your-mongodb-connection-string>
# PORT=5000

# start the backend in development (uses nodemon if available)
npm run dev
\`\`\`

3. Frontend setup

\`\`\`bash
cd ../frontend
npm install
npm start
\`\`\`

Open the frontend (usually at `http://localhost:3000`) and the backend API at `http://localhost:5000` (or the `PORT` you configured).

---

## 📡 API Endpoints (example)

All endpoints are prefixed with `/api/internships` by default.

- `GET /api/internships` — Fetch all internships (supports query/search)
- `POST /api/internships` — Create a new internship
- `GET /api/internships/:id` — Fetch a single internship
- `PUT /api/internships/:id` — Update an internship
- `DELETE /api/internships/:id` — Delete an internship

Use Postman or the frontend UI to exercise these endpoints.

---

## 🌍 Deployment Guide

Backend (Render):

- Create a Web Service on Render and connect your GitHub repo
- Add environment variables: `MONGO_URI` (and `PORT` if needed)
- Configure build/ start commands (`npm install` & `npm start` or `npm run start:prod`)

Frontend (Render / Static Hosting):

- In `frontend`, run `npm run build`
- Point your static host to the `build/` folder (or deploy via Render/Vercel)
- Set `REACT_APP_API_URL=<your-backend-url>` in the host's environment settings

---

## 🧪 Testing with Postman

- Import your API collection and test each CRUD endpoint
- Verify search, validation, and error responses

---

## 🤝 Contributing

Contributions are welcome. Please open an issue or submit a pull request with a clear description of your change.

---

## 📜 License

This project is available under the MIT License.
