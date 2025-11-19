# Authentication Testing Guide

## Demo Credentials

### Student Account
- **Email**: john.student@eduassist.tz
- **Password**: password123
- **Role**: Student

### Tutor Account
- **Email**: jane.tutor@eduassist.tz
- **Password**: password123
- **Role**: Tutor

## Testing Steps

### 1. Test Login Flow
1. Go to http://localhost:5173/
2. Click "Login" button
3. Enter student credentials
4. Click "Sign In"
5. **Expected**: Redirect to `/student/dashboard`
6. Logout and repeat with tutor credentials
7. **Expected**: Redirect to `/tutor/dashboard`

### 2. Test Registration Flow
1. Go to http://localhost:5173/register
2. **Step 1 - Account Info**:
   - Select role (Student or Tutor)
   - Enter email: test@example.com
   - Enter password: test123456
   - Confirm password: test123456
   - Click "Next"
3. **Step 2 - Profile Info**:
   - Enter name: Test User
   - Enter phone: +255712345678
   - Select university (dropdown will be empty for now)
   - Enter year: 2
   - Enter registration number: 2024/12345
   - If Tutor: Enter bio and hourly rate
   - Click "Complete Registration"
4. **Expected**: Success alert → Redirect to login

### 3. Test Protected Routes
1. While **not logged in**, try to access:
   - http://localhost:5173/student/dashboard
   - http://localhost:5173/tutor/dashboard
2. **Expected**: Redirect to `/login`

### 4. Test Token Persistence
1. Login with any credentials
2. Refresh the page (F5)
3. **Expected**: Stay logged in (token in localStorage)
4. Close browser tab and reopen
5. **Expected**: Stay logged in

### 5. Test Logout
1. Login with any credentials
2. (Logout button not yet implemented in dashboard)
3. Open browser DevTools → Console
4. Run: `localStorage.removeItem('token'); window.location.reload()`
5. **Expected**: Redirected to login

## Known Issues / Limitations

### Current Limitations
1. **Email Verification Disabled**: Backend sends verification email but auto-verifies for testing
2. **University Dropdown Empty**: Need to fetch universities from API
3. **Dashboard Pages**: Currently placeholders (StudentDashboardPage, TutorDashboardPage)
4. **No Logout Button**: Need to add to dashboard layout
5. **No Profile Completion**: After registration, user can't immediately login (need to verify email in production)

### Expected Backend Responses

#### Login Success
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "email": "john.student@eduassist.tz",
    "role": "student"
  }
}
```

#### Registration Success
```json
{
  "message": "Registration successful. Please verify your email."
}
```

#### Get Current User (/auth/me)
```json
{
  "user": {
    "id": 1,
    "email": "john.student@eduassist.tz",
    "role": "student",
    "createdAt": "2024-01-15T10:30:00.000Z"
  }
}
```

## Browser DevTools Checks

### Check Authentication State
Open Console and run:
```javascript
// Check if token exists
localStorage.getItem('token')

// Check current user (if logged in)
fetch('http://localhost:5000/api/auth/me', {
  headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
}).then(r => r.json()).then(console.log)
```

### Check API Calls
1. Open Network tab in DevTools
2. Filter by "Fetch/XHR"
3. Login or register
4. Check requests to `/api/auth/login` or `/api/auth/register`
5. Verify status codes: 200 (success), 400/401 (errors)

## Troubleshooting

### "Network Error" or "Failed to fetch"
- **Check**: Is backend running? (http://localhost:5000)
- **Check**: CORS settings in `server/src/app.js`
- **Check**: `.env` file in client has `VITE_API_URL=http://localhost:5000/api`

### "Invalid credentials" Error
- **Check**: Using correct demo credentials
- **Check**: Database has seeded users (run `npm run seed-db` in server)

### Redirect Loop
- **Check**: `AuthContext` not setting `loading` to false
- **Check**: Token exists but is invalid (clear localStorage)

### Dashboard Shows Loading Forever
- **Check**: `/auth/me` endpoint responding
- **Check**: Token in request headers
- **Check**: Browser console for errors

## Next Steps After Testing
1. ✅ Verify authentication works end-to-end
2. ⏭️ Build Student Dashboard with:
   - Browse tutors
   - Book sessions
   - View upcoming sessions
3. ⏭️ Build Tutor Dashboard with:
   - Manage availability
   - View session requests
   - Earnings overview
