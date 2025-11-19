# System Architecture

## Overview

EduAssist Tanzania is a full-stack web application built with a modern tech stack:

- **Frontend**: React.js with Vite
- **Backend**: Node.js with Express
- **Database**: PostgreSQL
- **Authentication**: JWT (JSON Web Tokens)

---

## Architecture Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                        Client Layer                          │
│                                                              │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐    │
│  │   React.js   │  │   Router     │  │   Context    │    │
│  │  Components  │  │              │  │   (State)    │    │
│  └──────────────┘  └──────────────┘  └──────────────┘    │
│                                                              │
│  ┌──────────────────────────────────────────────────────┐  │
│  │              API Service Layer                        │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                            │
                            │ HTTP/HTTPS
                            │
┌─────────────────────────────────────────────────────────────┐
│                      Server Layer (API)                      │
│                                                              │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐    │
│  │   Routes     │  │ Controllers  │  │  Middleware  │    │
│  └──────────────┘  └──────────────┘  └──────────────┘    │
│                                                              │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐    │
│  │   Services   │  │  Validators  │  │    Utils     │    │
│  └──────────────┘  └──────────────┘  └──────────────┘    │
│                                                              │
│  ┌──────────────────────────────────────────────────────┐  │
│  │              Models (Sequelize ORM)                   │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                            │
                            │
┌─────────────────────────────────────────────────────────────┐
│                     Database Layer                           │
│                                                              │
│  ┌──────────────────────────────────────────────────────┐  │
│  │              PostgreSQL Database                      │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

---

## Technology Stack

### Frontend
- **React.js 18** - UI library
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **Context API** - State management
- **Vite** - Build tool and dev server
- **CSS3** - Styling

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **Sequelize** - ORM for PostgreSQL
- **JWT** - Authentication
- **bcrypt** - Password hashing
- **Nodemailer** - Email service
- **Express Validator** - Input validation
- **Helmet** - Security headers
- **Morgan** - HTTP logging

### Database
- **PostgreSQL** - Relational database
- **UUID** - Primary keys

### DevOps
- **Docker** - Containerization (optional)
- **Git** - Version control
- **PM2** - Process manager (production)

---

## Application Flow

### 1. User Registration & Authentication

```
User → Register Form → API → Validate → Hash Password → 
Create User → Send Verification Email → Return Success
```

### 2. Student Booking Flow

```
Student → Search Tutors → View Profiles → Select Tutor → 
Choose Time Slot → Book Session → Payment → Confirmation
```

### 3. Tutor Session Management

```
Tutor → View Requests → Accept/Reject → Conduct Session → 
Mark Complete → Receive Rating → Update Leaderboard
```

---

## Key Features

### For Students
- Browse and search tutors
- Filter by subject, university, rating
- Book tutoring sessions
- Rate and review tutors
- Track session history
- Secure payments

### For Tutors
- Create and manage profile
- Set availability schedule
- Accept/reject session requests
- Track earnings
- Compete in leaderboard
- Receive ratings and feedback

### For Platform
- User authentication and authorization
- Role-based access control
- Email notifications
- Competition system
- Rating and review system
- Payment processing

---

## Security Measures

1. **Authentication**
   - JWT tokens with expiration
   - Secure password hashing (bcrypt)
   - Email verification

2. **Authorization**
   - Role-based access control
   - Route protection middleware
   - Token validation

3. **Data Protection**
   - Input validation and sanitization
   - SQL injection prevention (ORM)
   - XSS protection
   - CORS configuration
   - Rate limiting

4. **API Security**
   - Helmet.js for security headers
   - HTTPS in production
   - Environment variable management

---

## Database Design Principles

1. **Normalization**
   - Proper table relationships
   - Foreign key constraints
   - Avoid data redundancy

2. **Performance**
   - Indexed columns
   - Efficient queries
   - Connection pooling

3. **Scalability**
   - UUID primary keys
   - Modular schema design
   - Easy to extend

---

## Deployment Architecture

### Development
```
localhost:3000 (Frontend) → localhost:5000 (Backend) → localhost:5432 (Database)
```

### Production
```
CDN/Static Host (Frontend) → Load Balancer → 
API Servers (Backend) → Database Cluster (PostgreSQL)
```

---

## Future Enhancements

1. **Real-time Features**
   - WebSocket for live chat
   - Push notifications
   - Real-time availability updates

2. **Mobile App**
   - React Native application
   - Same backend API

3. **Analytics**
   - Dashboard for admins
   - Performance metrics
   - User behavior tracking

4. **AI Features**
   - Smart tutor recommendations
   - Automated scheduling
   - Price optimization

5. **Payment Integration**
   - M-Pesa integration
   - Tigo Pesa support
   - Airtel Money support

6. **Video Conferencing**
   - Integrated video calls
   - Screen sharing
   - Session recording
