# API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication

All authenticated endpoints require a Bearer token in the Authorization header:
```
Authorization: Bearer <token>
```

---

## Endpoints

### Authentication

#### Register
```http
POST /auth/register
```

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123",
  "role": "student",
  "name": "John Doe",
  "phoneNumber": "+255712345678",
  "universityId": "uuid",
  "courseId": "uuid"
}
```

**Response:**
```json
{
  "message": "Registration successful. Please verify your email."
}
```

#### Login
```http
POST /auth/login
```

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "token": "jwt-token",
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "role": "student"
  }
}
```

#### Get Current User
```http
GET /auth/me
```

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "role": "student"
  }
}
```

---

### Students

#### Get Student Profile
```http
GET /students/profile
```

**Response:**
```json
{
  "id": "uuid",
  "name": "John Doe",
  "email": "john@example.com",
  "university": {
    "id": "uuid",
    "name": "University of Dar es Salaam"
  },
  "course": {
    "id": "uuid",
    "name": "Computer Science"
  }
}
```

#### Search Tutors
```http
GET /students/tutors?subject=math&university=uuid
```

**Query Parameters:**
- `subject` (optional) - Filter by subject
- `university` (optional) - Filter by university
- `availability` (optional) - Filter by availability

**Response:**
```json
{
  "tutors": [
    {
      "id": "uuid",
      "name": "Jane Smith",
      "rating": 4.8,
      "university": "University of Dar es Salaam",
      "hourlyRate": 15000
    }
  ]
}
```

---

### Tutors

#### Get Tutor Profile
```http
GET /tutors/profile
```

#### Update Availability
```http
PUT /tutors/availability
```

**Request Body:**
```json
{
  "availability": [
    {
      "dayOfWeek": 1,
      "startTime": "09:00",
      "endTime": "17:00"
    }
  ]
}
```

---

### Sessions

#### Create Session
```http
POST /sessions
```

**Request Body:**
```json
{
  "tutorId": "uuid",
  "moduleId": "uuid",
  "scheduledDate": "2024-12-01T10:00:00Z",
  "duration": 60,
  "notes": "Need help with calculus"
}
```

#### Get Session
```http
GET /sessions/:id
```

#### Cancel Session
```http
DELETE /sessions/:id
```

---

### Ratings

#### Create Rating
```http
POST /ratings
```

**Request Body:**
```json
{
  "sessionId": "uuid",
  "tutorId": "uuid",
  "rating": 5,
  "comment": "Excellent tutor!"
}
```

#### Get Tutor Ratings
```http
GET /ratings/tutor/:tutorId
```

---

## Error Responses

All error responses follow this format:

```json
{
  "message": "Error message",
  "errors": []
}
```

### Common Status Codes

- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Internal Server Error
