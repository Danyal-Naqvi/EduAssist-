# EduAssist Tanzania

A comprehensive tutoring platform connecting students with qualified tutors from top universities in Tanzania.

## 🎯 Features

### For Students
- 🔍 Search and filter tutors by subject, university, and rating
- 📅 Book tutoring sessions with available tutors
- ⭐ Rate and review tutors after sessions
- 📊 Track session history and progress
- 💳 Secure payment processing

### For Tutors
- 👤 Create and manage professional profile
- 🗓️ Set availability schedule
- 📥 Accept or reject session requests
- 💰 Track earnings and sessions
- 🏆 Compete in leaderboard rankings
- ⭐ Receive ratings and feedback

### Platform Features
- 🔐 Secure authentication and authorization
- 📧 Email verification and notifications
- 🏅 Monthly competition system for tutors
- 💬 Rating and review system
- 📱 Responsive design for all devices

## 🛠️ Technology Stack

### Frontend
- React.js 18
- React Router
- Axios
- Vite
- CSS3

### Backend
- Node.js
- Express.js
- PostgreSQL
- Sequelize ORM
- JWT Authentication
- Nodemailer

## 📁 Project Structure

```
eduassist-tanzania/
├── client/                  # React frontend
│   ├── src/
│   │   ├── components/      # Reusable components
│   │   ├── pages/           # Page components
│   │   ├── layouts/         # Layout wrappers
│   │   ├── services/        # API services
│   │   ├── context/         # React Context
│   │   ├── hooks/           # Custom hooks
│   │   ├── utils/           # Utility functions
│   │   └── styles/          # CSS files
│   └── package.json
│
├── server/                  # Node.js backend
│   ├── src/
│   │   ├── config/          # Configuration
│   │   ├── models/          # Database models
│   │   ├── controllers/     # Route controllers
│   │   ├── routes/          # API routes
│   │   ├── middleware/      # Express middleware
│   │   ├── services/        # Business logic
│   │   ├── validators/      # Input validation
│   │   └── utils/           # Utility functions
│   └── package.json
│
├── shared/                  # Shared code
├── docs/                    # Documentation
└── package.json             # Root package.json
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- PostgreSQL (v14 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/eduassist-tanzania.git
cd eduassist-tanzania
```

2. **Install dependencies**
```bash
npm run install:all
```

3. **Setup PostgreSQL Database**
```bash
createdb eduassist_db
```

4. **Configure environment variables**

Backend (server/.env):
```env
NODE_ENV=development
PORT=5000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=eduassist_db
DB_USER=postgres
DB_PASSWORD=your_password
JWT_SECRET=your-secret-key
```

Frontend (client/.env):
```env
VITE_API_URL=http://localhost:5000/api
```

5. **Start development servers**
```bash
npm run dev
```

This will start:
- Backend API on http://localhost:5000
- Frontend app on http://localhost:3000

## 📚 Documentation

- [API Documentation](docs/API.md)
- [Database Schema](docs/DATABASE_SCHEMA.md)
- [Setup Instructions](docs/SETUP.md)
- [Architecture](docs/ARCHITECTURE.md)

## 🐳 Docker

Run with Docker Compose:
```bash
docker-compose up -d
```

Stop services:
```bash
docker-compose down
```

## 🧪 Testing

Run tests:
```bash
npm test
```

## 📦 Building for Production

### Build Frontend
```bash
cd client
npm run build
```

### Build Backend
```bash
cd server
npm start
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License.

## 👥 Authors

- Your Name - Initial work

## 🙏 Acknowledgments

- University of Dar es Salaam
- Sokoine University of Agriculture
- Muhimbili University of Health
- All contributing tutors and students

## 📞 Contact

For questions or support, please contact:
- Email: info@eduassist.tz
- Website: https://eduassist.tz

---

Made with ❤️ for Tanzanian students and tutors
