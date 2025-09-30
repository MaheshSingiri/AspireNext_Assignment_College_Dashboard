# College Dashboard

## Project Overview
College Dashboard is a web app where users can:
- See a list of colleges.
- Search and filter colleges by name, location, course, and fee.
- Add colleges to favorites.
- Write and read reviews for colleges.
- Switch between light and dark mode.

It uses **React** for the frontend, **Node.js + Express** for the backend, and **SQLite** as the database.

---

## Steps to Run Locally

### 1. Clone the Repository
```bash
git clone <your-github-repo-url>
cd college
```
**2. Run Backend**
cd backend
npm install
npm run dev

Backend runs at: http://localhost:5000

**3. Run Frontend**
cd ../frontend
npm install
npm start

Frontend runs at: http://localhost:3000

**4. Open in Browser**
Go to http://localhost:3000 to use the app.

**5. 🛠 Tech Stack**
Frontend: React, React Router, Axios
Backend: Node.js, Express
Database: SQLite
Styling: CSS

**6. 📝 Additional Notes**
Start the backend server before the frontend.
Favorites and reviews are saved in the SQLite database.
Use the navbar to toggle dark mode.
