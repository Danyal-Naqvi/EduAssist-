# Database Schema

## Overview

The EduAssist Tanzania database uses PostgreSQL with the following main entities:

- Users
- Students
- Tutors
- Universities
- Courses
- Modules
- Sessions
- Ratings
- Availability
- Competitions

---

## Entity Relationship Diagram

```
Users (1) ──< (1) Students
Users (1) ──< (1) Tutors

Universities (1) ──< (many) Students
Universities (1) ──< (many) Tutors
Universities (1) ──< (many) Courses

Courses (1) ──< (many) Modules

Students (1) ──< (many) Sessions
Tutors (1) ──< (many) Sessions

Sessions (1) ──< (1) Ratings

Tutors (1) ──< (many) Availability
```

---

## Tables

### users
| Column | Type | Constraints |
|--------|------|-------------|
| id | UUID | PRIMARY KEY |
| email | VARCHAR | UNIQUE, NOT NULL |
| password | VARCHAR | NOT NULL |
| role | ENUM | NOT NULL (student, tutor, admin) |
| isVerified | BOOLEAN | DEFAULT false |
| verificationToken | VARCHAR | |
| createdAt | TIMESTAMP | |
| updatedAt | TIMESTAMP | |

### students
| Column | Type | Constraints |
|--------|------|-------------|
| id | UUID | PRIMARY KEY |
| userId | UUID | FOREIGN KEY (users.id) |
| name | VARCHAR | NOT NULL |
| phoneNumber | VARCHAR | |
| universityId | UUID | FOREIGN KEY (universities.id) |
| courseId | UUID | FOREIGN KEY (courses.id) |
| yearOfStudy | INTEGER | |
| avatar | VARCHAR | |
| createdAt | TIMESTAMP | |
| updatedAt | TIMESTAMP | |

### tutors
| Column | Type | Constraints |
|--------|------|-------------|
| id | UUID | PRIMARY KEY |
| userId | UUID | FOREIGN KEY (users.id) |
| name | VARCHAR | NOT NULL |
| phoneNumber | VARCHAR | |
| universityId | UUID | FOREIGN KEY (universities.id) |
| bio | TEXT | |
| hourlyRate | DECIMAL(10,2) | DEFAULT 0 |
| avatar | VARCHAR | |
| rating | DECIMAL(3,2) | DEFAULT 0 |
| totalSessions | INTEGER | DEFAULT 0 |
| competitionPoints | INTEGER | DEFAULT 0 |
| createdAt | TIMESTAMP | |
| updatedAt | TIMESTAMP | |

### universities
| Column | Type | Constraints |
|--------|------|-------------|
| id | UUID | PRIMARY KEY |
| name | VARCHAR | UNIQUE, NOT NULL |
| location | VARCHAR | |
| code | VARCHAR | UNIQUE |
| createdAt | TIMESTAMP | |
| updatedAt | TIMESTAMP | |

### courses
| Column | Type | Constraints |
|--------|------|-------------|
| id | UUID | PRIMARY KEY |
| name | VARCHAR | NOT NULL |
| code | VARCHAR | UNIQUE |
| universityId | UUID | FOREIGN KEY (universities.id) |
| createdAt | TIMESTAMP | |
| updatedAt | TIMESTAMP | |

### modules
| Column | Type | Constraints |
|--------|------|-------------|
| id | UUID | PRIMARY KEY |
| name | VARCHAR | NOT NULL |
| code | VARCHAR | NOT NULL |
| courseId | UUID | FOREIGN KEY (courses.id) |
| description | TEXT | |
| createdAt | TIMESTAMP | |
| updatedAt | TIMESTAMP | |

### sessions
| Column | Type | Constraints |
|--------|------|-------------|
| id | UUID | PRIMARY KEY |
| studentId | UUID | FOREIGN KEY (students.id) |
| tutorId | UUID | FOREIGN KEY (tutors.id) |
| moduleId | UUID | FOREIGN KEY (modules.id) |
| scheduledDate | TIMESTAMP | NOT NULL |
| duration | INTEGER | NOT NULL |
| status | ENUM | DEFAULT 'pending' |
| notes | TEXT | |
| price | DECIMAL(10,2) | |
| createdAt | TIMESTAMP | |
| updatedAt | TIMESTAMP | |

### ratings
| Column | Type | Constraints |
|--------|------|-------------|
| id | UUID | PRIMARY KEY |
| sessionId | UUID | FOREIGN KEY (sessions.id) |
| studentId | UUID | FOREIGN KEY (students.id) |
| tutorId | UUID | FOREIGN KEY (tutors.id) |
| rating | INTEGER | CHECK (1-5) |
| comment | TEXT | |
| createdAt | TIMESTAMP | |
| updatedAt | TIMESTAMP | |

### availabilities
| Column | Type | Constraints |
|--------|------|-------------|
| id | UUID | PRIMARY KEY |
| tutorId | UUID | FOREIGN KEY (tutors.id) |
| dayOfWeek | INTEGER | CHECK (0-6) |
| startTime | TIME | NOT NULL |
| endTime | TIME | NOT NULL |
| isAvailable | BOOLEAN | DEFAULT true |
| createdAt | TIMESTAMP | |
| updatedAt | TIMESTAMP | |

### competitions
| Column | Type | Constraints |
|--------|------|-------------|
| id | UUID | PRIMARY KEY |
| name | VARCHAR | NOT NULL |
| startDate | DATE | NOT NULL |
| endDate | DATE | NOT NULL |
| description | TEXT | |
| isActive | BOOLEAN | DEFAULT true |
| createdAt | TIMESTAMP | |
| updatedAt | TIMESTAMP | |

---

## Indexes

```sql
CREATE INDEX idx_students_university ON students(universityId);
CREATE INDEX idx_tutors_university ON tutors(universityId);
CREATE INDEX idx_sessions_student ON sessions(studentId);
CREATE INDEX idx_sessions_tutor ON sessions(tutorId);
CREATE INDEX idx_ratings_tutor ON ratings(tutorId);
CREATE INDEX idx_availability_tutor ON availabilities(tutorId);
```

---

## Sample Data

### Universities
- University of Dar es Salaam (UDSM)
- Sokoine University of Agriculture (SUA)
- Muhimbili University of Health (MUHAS)
- Ardhi University (ARU)
- Mzumbe University

### User Roles
- **Student**: Can book sessions, rate tutors
- **Tutor**: Can offer tutoring, manage availability
- **Admin**: Platform management

### Session Status
- `pending` - Awaiting tutor confirmation
- `confirmed` - Tutor accepted
- `completed` - Session finished
- `cancelled` - Session cancelled
