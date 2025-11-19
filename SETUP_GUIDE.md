# EduAssist Tanzania - Setup Guide

## 📋 Before Frontend Implementation

Follow these steps to prepare your backend before starting frontend development:

---

## 🔧 Step 1: Database Setup

### Install PostgreSQL
If you haven't installed PostgreSQL yet:
- **Windows**: Download from [postgresql.org](https://www.postgresql.org/download/windows/)
- **macOS**: `brew install postgresql`
- **Linux**: `sudo apt-get install postgresql`

### Create Database
```powershell
# Using psql command (make sure PostgreSQL bin is in PATH)
psql -U postgres
CREATE DATABASE eduassist_db;
\q
```

Or use pgAdmin GUI to create a database named `eduassist_db`.

---

## 🔧 Step 2: Configure Environment

1. **Update `.env` file** in `server/` directory:
```env
NODE_ENV=development
PORT=5000

# Database - UPDATE THESE
DB_HOST=localhost
DB_PORT=5432
DB_NAME=eduassist_db
DB_USER=postgres
DB_PASSWORD=your_actual_postgres_password

# JWT - GENERATE A STRONG SECRET
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRES_IN=7d

# Email (Optional for now, can configure later)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-specific-password
EMAIL_FROM=noreply@eduassist.tz

# CORS
CORS_ORIGIN=http://localhost:5173

# Client URL
CLIENT_URL=http://localhost:5173
```

2. **Important**: Update `DB_PASSWORD` with your PostgreSQL password!

---

## 🔧 Step 3: Install Dependencies

```powershell
cd D:\EduAssist\server
npm install
```

---

## 🔧 Step 4: Setup Database Tables

This will create all tables in your database:

```powershell
cd D:\EduAssist\server
npm run setup-db
```

You should see:
```
✅ Database connection established successfully.
✅ All models synchronized successfully.
🎉 Database setup complete!
```

---

## 🔧 Step 5: Seed Sample Data (Optional but Recommended)

This creates sample universities, courses, modules, and test users:

```powershell
npm run seed-db
```

You'll get sample credentials:
- **Student**: `john.student@eduassist.tz` / `password123`
- **Tutor**: `jane.tutor@eduassist.tz` / `password123`

---

## 🔧 Step 6: Start Backend Server

```powershell
npm run dev
```

You should see:
```
🚀 Server running on port 5000
✅ Database connected successfully
```

Test the API: Open http://localhost:5000/api/health (if health endpoint exists)

---

## 🔧 Step 7: Configure Frontend

1. **Update client `.env`**:
```powershell
cd D:\EduAssist\client
```

Create `.env` file:
```env
VITE_API_URL=http://localhost:5000/api
VITE_APP_NAME=EduAssist Tanzania
```

2. **Install frontend dependencies**:
```powershell
npm install
```

---

## ✅ Verification Checklist

Before starting frontend implementation, ensure:

- [ ] PostgreSQL is installed and running
- [ ] Database `eduassist_db` is created
- [ ] `.env` file is configured with correct DB credentials
- [ ] `npm run setup-db` completed successfully
- [ ] `npm run seed-db` completed successfully (optional)
- [ ] Backend server starts without errors (`npm run dev`)
- [ ] You can access the server at http://localhost:5000

---

## 🚀 Next Steps: Frontend Implementation

Now you're ready to implement the frontend! The backend provides these API endpoints:

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login
- `POST /api/auth/logout` - Logout
- `GET /api/auth/me` - Get current user

### Sessions
- `POST /api/sessions` - Create session
- `POST /api/sessions/:id/confirm` - Confirm session (tutor)
- `POST /api/sessions/:id/complete` - Complete session
- `POST /api/sessions/:id/rate` - Rate session
- `GET /api/sessions/student/my-sessions` - Get student's sessions
- `GET /api/sessions/tutor/my-sessions` - Get tutor's sessions

### Payments
- `POST /api/payments/initiate` - Initiate payment
- `POST /api/payments/:sessionId/confirm` - Confirm payment
- `GET /api/payments/student/my-payments` - Get student payments
- `GET /api/payments/tutor/:tutorId/earnings` - Get tutor earnings

### Recommendations
- `POST /api/recommendations` - Recommend tutor
- `GET /api/recommendations/received` - Get received recommendations

### Notifications
- `GET /api/notifications` - Get user notifications
- `GET /api/notifications/unread-count` - Get unread count
- `PUT /api/notifications/:id/read` - Mark as read

### Competitions
- `GET /api/competitions/rankings` - Get current rankings
- `GET /api/competitions/top-tutors` - Get top tutors
- `GET /api/competitions/tutor/:tutorId/rank` - Get tutor rank

---

## 🐛 Troubleshooting

### Database Connection Issues
```
Error: connect ECONNREFUSED 127.0.0.1:5432
```
**Solution**: 
- Ensure PostgreSQL service is running
- Check DB credentials in `.env`
- Verify database `eduassist_db` exists

### Port Already in Use
```
Error: listen EADDRINUSE: address already in use :::5000
```
**Solution**: 
- Change PORT in `.env` to another port (e.g., 5001)
- Or kill the process using port 5000

### Module Not Found
```
Error: Cannot find module 'express'
```
**Solution**: 
```powershell
cd D:\EduAssist\server
npm install
```

---

## 📝 Development Workflow

1. **Backend**: `cd D:\EduAssist\server && npm run dev` (Port 5000)
2. **Frontend**: `cd D:\EduAssist\client && npm run dev` (Port 5173)
3. **Database**: Keep PostgreSQL running

---

## 🎯 Ready to Build Frontend?

Once all steps are complete, you can start implementing:
1. Authentication screens (Login/Register)
2. Student dashboard
3. Tutor dashboard
4. Session booking flow
5. Payment integration UI
6. Recommendation system UI
7. Notification center
8. Competition leaderboard

Happy coding! 🚀
