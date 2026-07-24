# Authentication Feature (MVP)

## Goal

Provide a simple and secure authentication flow for the MVP.

This feature is responsible for:

- User registration
- User login
- Session management
- Protected routes
- User logout

The following features are **out of MVP scope**:

- Email verification
- Forgot password
- Reset password
- Remember me
- Two-factor authentication
- Refresh token

---

# User Flow

Register
↓
Login
↓
Session Created
↓
Access Protected Routes
↓
Logout

---

# Authentication Strategy

- Session is managed using **HttpOnly Cookies**.
- The authentication token is **never accessible from the frontend**.
- The browser automatically sends the cookie with authenticated requests.
- Frontend never stores the token in LocalStorage or SessionStorage.

---

# Current User

The authenticated user is retrieved from: GET /auth/me
Frontend relies on this endpoint to determine whether the user is authenticated.

---

# Session Expiration

If the session becomes invalid:
401 Unauthorized
↓
Redirect to /login

No refresh-token flow is included in the MVP.

---

# API Contract

POST /auth/register

POST /auth/login

POST /auth/logout

GET /auth/me

---

# Frontend Responsibilities

- Validate user input before sending requests.
- Handle authentication errors.
- Redirect after successful authentication.
- Protect authenticated routes.
- Display authenticated user information returned by `/auth/me`.

---

# Notes

Backend implementation details (JWT generation, cookie configuration, refresh tokens, etc.) will be designed when the backend architecture is implemented.
