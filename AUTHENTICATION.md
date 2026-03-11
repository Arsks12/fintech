# Authentication System 🔐

The Round-Up Savings Simulator now includes a complete user authentication system where each user has their own isolated database.

## Features

✅ **User Registration** - Create new accounts with email/password
✅ **User Login** - Secure authentication for returning users
✅ **User-Specific Data** - Each user has their own savings data
✅ **Session Management** - Stay logged in across browser sessions
✅ **Data Isolation** - Your data is completely separate from other users
✅ **Logout** - Securely end your session

## How It Works

### Data Storage

Each user's data is stored separately in the browser's localStorage with a unique key:
```
roundup-savings-storage-{userId}
```

This means:
- User A's transactions are completely separate from User B's
- Each user starts with ₹1,00,000 in their main account
- All balances and transactions are user-specific

### Security Notes

⚠️ **This is a demo application** using localStorage for simplicity.

For production use, you should:
- Use a backend server (Node.js, Python, etc.)
- Store passwords securely with bcrypt or similar
- Use JWT tokens or session cookies
- Implement a real database (PostgreSQL, MongoDB, etc.)
- Add email verification
- Implement password reset functionality
- Use HTTPS

## Usage

### Creating an Account

1. Navigate to the app
2. Click "Sign Up"
3. Enter your:
   - Full Name
   - Email Address
   - Password (min 6 characters)
4. Click "Sign Up"
5. You'll be automatically logged in

### Logging In

1. Navigate to the app
2. Enter your:
   - Email Address
   - Password
3. Click "Log In"

### Logging Out

Click the "Logout" button in the top-right corner of the dashboard.

## File Structure

```
lib/
  auth.tsx           # Authentication context and hooks
components/
  AuthForm.tsx       # Login/Signup form component
  ProtectedRoute.tsx # Route protection wrapper
app/
  auth/
    page.tsx         # Authentication page
  layout.tsx         # Root layout with AuthProvider
  page.tsx           # Protected dashboard page
```

## API

### useAuth Hook

```typescript
const { user, isLoading, login, signup, logout } = useAuth();

// user: Current user object or null
// isLoading: Boolean indicating if auth is loading
// login(email, password): Login function
// signup(name, email, password): Signup function
// logout(): Logout function
```

### User-Specific Store

```typescript
const useUserStore = createUserStore(userId);
const { mainBalance, piggyBalance, transactions, ... } = useUserStore();
```

## Demo Accounts

Since this uses localStorage, you can create multiple accounts by:
1. Signing up with different emails
2. Each account will have its own data
3. Switch between accounts by logging out and logging back in

## Extending the System

To add more features:

### Add Profile Management
- Create a profile page
- Allow users to update their name/email
- Add profile pictures

### Add Data Export
- Export transaction history as CSV
- Generate PDF reports
- Email summaries

### Add Social Features
- Share savings goals
- Compare with friends
- Achievement badges

### Add Backend Integration
- Replace localStorage with API calls
- Use NextAuth.js for OAuth (Google, GitHub, etc.)
- Implement server-side session management
