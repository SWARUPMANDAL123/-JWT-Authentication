# 🔐 JWT Authentication — Security Notes
## Task 3: Authentication & Protected Routes

---

## 📦 Project Structure

```
auth-jwt-app/
├── backend/
│   ├── server.js              ← Express app entry point
│   ├── .env                   ← Secrets (NEVER commit to GitHub)
│   ├── package.json
│   ├── models/
│   │   └── User.js            ← MongoDB user schema
│   ├── middleware/
│   │   └── auth.js            ← JWT verification middleware
│   └── routes/
│       ├── authRoutes.js      ← /signup, /login, /logout, /me
│       └── protectedRoutes.js ← /dashboard, /profile (JWT required)
└── frontend/
    ├── index.html
    ├── package.json
    ├── vite.config.js
    └── src/
        ├── main.jsx
        ├── App.jsx             ← Route definitions
        ├── index.css
        ├── components/
        │   └── ProtectedRoute.jsx  ← Guards private pages
        └── pages/
            ├── Signup.jsx
            ├── Login.jsx
            └── Dashboard.jsx
```

---

## 🚀 How to Run

### Step 1 — Backend Setup
```bash
cd backend
npm install
# Edit .env — add your MongoDB Atlas URI and JWT_SECRET
node server.js
```

### Step 2 — Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

### Step 3 — Open in Browser
```
http://localhost:5173
```

---

## 🛡️ Where to Store JWT Tokens

| Storage Method    | XSS Safe | CSRF Safe       | Recommended |
|-------------------|----------|-----------------|-------------|
| **httpOnly Cookie** | ✅ YES  | ⚠️ Need CSRF token | ✅ **BEST** |
| localStorage      | ❌ NO   | ✅ YES          | ❌ AVOID    |
| sessionStorage    | ❌ NO   | ✅ YES          | ❌ AVOID    |
| JS Memory (var)   | ✅ YES  | ✅ YES          | ✅ Good (lost on refresh) |

### ✅ This Project Uses: httpOnly Cookie
```js
res.cookie("token", token, {
  httpOnly: true,   // JS cannot read it → XSS safe
  secure: false,    // Set TRUE in production (requires HTTPS)
  sameSite: "Lax",  // Prevents CSRF in most cases
  maxAge: 86400000  // 1 day in milliseconds
});
```

---

## ⚠️ Common Security Pitfalls

### 1. ❌ Storing JWT in localStorage
```js
// WRONG — exposed to XSS
localStorage.setItem("token", jwt);
```
Any malicious script can do `localStorage.getItem("token")` and steal it.

### 2. ❌ Weak JWT_SECRET
```
JWT_SECRET=secret   ← WRONG, brute-forceable
JWT_SECRET=aB3$kP9#mN2@qR7!xZ4&wY6   ← CORRECT, long random string
```

### 3. ❌ No Token Expiry
```js
jwt.sign(payload, secret)              // ← WRONG, never expires
jwt.sign(payload, secret, { expiresIn: "1d" })  // ← CORRECT
```

### 4. ❌ Exposing Sensitive Data in JWT Payload
```js
// WRONG — anyone can decode base64 payload
jwt.sign({ password: user.password }, secret)

// CORRECT — only store non-sensitive identifiers
jwt.sign({ id: user._id, name: user.name, email: user.email }, secret)
```

### 5. ❌ Low bcrypt saltRounds
```js
bcrypt.hash(password, 4)   // ← WRONG, too fast to crack
bcrypt.hash(password, 12)  // ← CORRECT, slow enough to be secure
```

### 6. ❌ Revealing Which Field Failed Login
```js
// WRONG — tells attacker the email exists
if (!user) return res.json({ message: "Email not found" });
if (!isMatch) return res.json({ message: "Wrong password" });

// CORRECT — generic message
return res.json({ message: "Invalid email or password." });
```

### 7. ❌ Not Using HTTPS in Production
```
// In production, always set:
secure: true   // in cookie options
// And serve over HTTPS only
```

---

## ✅ Security Checklist for This Project

- [x] Passwords hashed with bcrypt (saltRounds=12)
- [x] JWT issued on login with 1-day expiry
- [x] Token stored in httpOnly cookie (XSS safe)
- [x] Token verified in middleware on every protected route
- [x] CORS configured with `credentials: true`
- [x] Generic login error messages (no user enumeration)
- [x] Logout clears the cookie
- [x] No sensitive data in JWT payload

---

## 📡 API Endpoints

| Method | Endpoint                    | Auth Required | Description        |
|--------|-----------------------------|---------------|--------------------|
| POST   | /api/auth/signup            | ❌ No         | Register new user  |
| POST   | /api/auth/login             | ❌ No         | Login & get cookie |
| POST   | /api/auth/logout            | ❌ No         | Clear cookie       |
| GET    | /api/auth/me                | ❌ No         | Check auth status  |
| GET    | /api/protected/dashboard    | ✅ Yes (JWT)  | Protected data     |
| GET    | /api/protected/profile      | ✅ Yes (JWT)  | User profile       |

---

*Built for Alfido Tech Internship — Task 3*
