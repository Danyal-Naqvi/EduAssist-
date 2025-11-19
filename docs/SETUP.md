# Setup Instructions

## Prerequisites

- Node.js (v18 or higher)
- PostgreSQL (v14 or higher)
- npm or yarn
- Git

---

## Backend Setup

### 1. Navigate to Server Directory
```bash
cd server
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Setup PostgreSQL Database

**Create Database:**
```bash
createdb eduassist_db
```

Or using psql:
```sql
CREATE DATABASE eduassist_db;
```

### 4. Environment Configuration

Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

Update the `.env` file with your settings:
```env
NODE_ENV=development
PORT=5000

DB_HOST=localhost
DB_PORT=5432
DB_NAME=eduassist_db
DB_USER=postgres
DB_PASSWORD=your_password

JWT_SECRET=your-super-secret-jwt-key
JWT_EXPIRES_IN=7d

EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-email-password

CORS_ORIGIN=http://localhost:3000
```

### 5. Run Migrations (Optional)
```bash
npm run migrate
```

### 6. Seed Database (Optional)
```bash
npm run seed
```

### 7. Start Development Server
```bash
npm run dev
```

The server should now be running on `http://localhost:5000`

---

## Frontend Setup

### 1. Navigate to Client Directory
```bash
cd client
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Environment Configuration

Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

Update the `.env` file:
```env
VITE_API_URL=http://localhost:5000/api
VITE_APP_NAME=EduAssist Tanzania
```

### 4. Start Development Server
```bash
npm run dev
```

The client should now be running on `http://localhost:3000`

---

## Docker Setup (Optional)

### 1. Build and Run with Docker Compose
```bash
docker-compose up -d
```

This will start:
- PostgreSQL database
- Backend server
- Frontend application

### 2. Stop Services
```bash
docker-compose down
```

---

## Testing

### Backend Tests
```bash
cd server
npm test
```

### Frontend Tests
```bash
cd client
npm test
```

---

## Production Deployment

### Backend

1. Set `NODE_ENV=production` in `.env`
2. Update database credentials
3. Build the application (if using TypeScript)
4. Start with PM2:
```bash
pm2 start server.js --name eduassist-api
```

### Frontend

1. Build the production bundle:
```bash
npm run build
```

2. Serve the `dist` folder with a web server (Nginx, Apache, etc.)

---

## Common Issues

### Port Already in Use
If port 5000 or 3000 is already in use, change the port in the `.env` file.

### Database Connection Error
- Verify PostgreSQL is running
- Check database credentials in `.env`
- Ensure database exists

### CORS Errors
- Verify `CORS_ORIGIN` in server `.env` matches frontend URL
- Check that both servers are running

---

## Next Steps

1. Create initial admin user
2. Add universities and courses data
3. Configure email service
4. Set up file upload storage
5. Configure payment integration (M-Pesa, etc.)
