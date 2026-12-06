# LeadFlow CRM — Client Lead Management System

A full-stack MERN application designed to help businesses manage client leads, track communication, schedule follow-ups, and organize their sales pipeline from one centralized dashboard.

**Live Demo:** https://leadflowgeneration.vercel.app/

**Backend API:** https://future-fs-02-leadflow.onrender.com/

**GitHub Repository:** https://github.com/sujandumre/FUTURE_FS_02-LeadFlow

---

## Overview

LeadFlow CRM is a client lead management system built using the MERN stack. It provides an admin dashboard where users can manage leads, monitor their status, maintain communication records, and schedule future follow-ups.

The application also includes a public contact form that allows potential clients to submit inquiries, which are automatically stored as leads in the system.

## Features

### Authentication
- Admin login and authentication.
- JWT-based authentication.
- Protected API routes.
- Secure password hashing using bcrypt.

### Dashboard
- Overview of lead statistics.
- Total leads and lead status summaries.
- Recent leads.
- Upcoming follow-ups.

### Lead Management
- Create new leads.
- View all leads.
- Search leads by name or email.
- Filter leads by status.
- View individual lead details.
- Edit existing lead information.
- Delete leads with confirmation.

### Notes & Activities
- Add notes to individual leads.
- Maintain communication history.
- Display notes with timestamps.

### Follow-up Management
- Schedule follow-up dates.
- Update existing follow-up dates.
- View scheduled follow-ups.

### Public Contact Form
- Publicly accessible contact page.
- Collect potential client information.
- Automatically create new leads from contact submissions.

---

## Technology Stack

### Frontend
- React.js
- Vite
- React Router DOM
- Axios
- Lucide React
- CSS3

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Tokens (JWT)
- bcryptjs
- CORS

### Deployment
- **Frontend:** Vercel
- **Backend:** Render
- **Database:** MongoDB Atlas
- **Version Control:** Git & GitHub

---

## Project Structure

```text
Client-lead-management/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   │
│   ├── .env
│   ├── vercel.json
│   └── package.json
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env
│   ├── server.js
│   └── package.json
│
├── .gitignore
└── README.md
```

---

## Installation & Setup

Follow these instructions to run LeadFlow CRM locally.

### 1. Clone the Repository

```bash
git clone https://github.com/sujandumre/FUTURE_FS_02-LeadFlow.git
```

### 2. Navigate to the Project

```bash
cd FUTURE_FS_02-LeadFlow
```

### 3. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the backend directory:

```env
PORT=5000
MONGO_URL=your_mongodb_connection_string
JWT_SECRET=your_strong_secret_key
```

Start the backend development server:

```bash
npm run dev
```

The backend will run at:

`http://localhost:5000`

### 4. Frontend Setup

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the frontend directory:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend development server:

```bash
npm run dev
```

The frontend will run at the local URL provided by Vite, usually:

`http://localhost:5173`

---

## API Overview

The backend exposes RESTful API endpoints for authentication and lead management.

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/login` | Admin login |
| GET | `/api/auth/profile` | Get authenticated admin profile |

### Lead Management

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/leads/public` | Submit public contact form |
| GET | `/api/leads` | Get all leads |
| POST | `/api/leads` | Create a new lead |
| GET | `/api/leads/:id` | Get lead details |
| PUT | `/api/leads/:id` | Update a lead |
| DELETE | `/api/leads/:id` | Delete a lead |
| POST | `/api/leads/:id/notes` | Add a note |
| PATCH | `/api/leads/:id/follow-up` | Update follow-up date |

Protected endpoints require a valid JWT authentication token.

---

## Environment Variables

| Variable | Description |
|---|---|
| `PORT` | Backend server port |
| `MONGO_URL` | MongoDB connection string |
| `JWT_SECRET` | Secret used for signing JWT tokens |
| `VITE_API_URL` | Backend API URL used by the frontend |

**Important:** Never commit `.env` files, database credentials, JWT secrets, or other sensitive information to GitHub.

---

## Deployment

LeadFlow CRM is deployed using:

- Frontend: [Vercel](https://vercel.com/)
- Backend: [Render](https://render.com/)
- Database: [MongoDB Atlas](https://www.mongodb.com/atlas)

The deployed application is accessible through the live demo link above.

---

## Future Improvements

- Advanced lead analytics and reporting.
- Lead assignment to multiple team members.
- Email notifications and reminders.
- Lead activity timeline.
- CSV and Excel export.
- Role-based access control.
- Improved dashboard analytics.

---

## Author

**Sujan Dumre**

Final-Year Computer Engineering Student | Full Stack Developer

- **GitHub:** https://github.com/sujandumre
- **LinkedIn:** https://linkedin.com/in/dumresujan/
- **Email:** dumresujan12@gmail.com

---

## License

This project is licensed under the MIT License. See the `LICENSE` file for details if one is included in the repository.

---

**Built with the MERN Stack.**
