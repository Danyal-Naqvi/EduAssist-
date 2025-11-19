# EduAssist Tanzania - Server

Node.js + Express backend for the EduAssist Tanzania platform.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file from `.env.example`:
```bash
cp .env.example .env
```

3. Set up PostgreSQL database:
```bash
createdb eduassist_db
```

4. Run migrations:
```bash
npm run migrate
```

5. (Optional) Seed database:
```bash
npm run seed
```

6. Start development server:
```bash
npm run dev
```

## Project Structure

- `/src/config` - Configuration files
- `/src/models` - Database models
- `/src/controllers` - Request handlers
- `/src/routes` - API routes
- `/src/middleware` - Express middleware
- `/src/services` - Business logic
- `/src/validators` - Input validation
- `/src/utils` - Utility functions
- `/src/database` - Migrations and seeders

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `POST /api/auth/verify-email` - Verify email
- `GET /api/auth/me` - Get current user

### Students
- `GET /api/students/profile` - Get student profile
- `PUT /api/students/profile` - Update profile
- `GET /api/students/tutors` - Search tutors

### Tutors
- `GET /api/tutors/profile` - Get tutor profile
- `PUT /api/tutors/profile` - Update profile
- `GET /api/tutors/modules` - Get modules
- `PUT /api/tutors/availability` - Update availability

### Sessions
- `POST /api/sessions` - Create session
- `GET /api/sessions/:id` - Get session
- `PUT /api/sessions/:id` - Update session
- `DELETE /api/sessions/:id` - Cancel session

### Ratings
- `POST /api/ratings` - Create rating
- `GET /api/ratings/tutor/:tutorId` - Get tutor ratings

### Competition
- `GET /api/competitions/leaderboard` - Get leaderboard
- `GET /api/competitions/current` - Get current competition
