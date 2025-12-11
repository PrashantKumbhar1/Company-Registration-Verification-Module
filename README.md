# Bluestock Warm-Up Assignment — Backend Service  
Tech Stack: Node.js • Express • PostgreSQL (Neon) • Firebase Auth • JWT • Jest

## 🚀 Overview
This project implements a production-ready backend for the Bluestock warm-up assignment.  
It includes:

- Firebase Authentication → Backend JWT issuance  
- Secure Postgres (Neon) database integration  
- Company profile CRUD (register, get, update)  
- Protected routes with JWT middleware  
- Input validation & centralized error handling  
- Unit tests (Jest + Supertest)  
- Clean environment-based configuration  

---

# 📁 Project Structure
backend/
├── src/
│ ├── controllers/
│ │ ├── firebaseAuthController.js
│ │ └── companyController.js
│ ├── models/
│ │ ├── userModel.js
│ │ └── companyModel.js
│ ├── middleware/
│ │ └── authMiddleware.js
│ ├── config/
│ │ ├── db.js
│ │ ├── env.js
│ │ └── firebase-service-account.json (not committed)
│ ├── routes/
│ │ ├── firebaseAuthRoutes.js
│ │ ├── companyRoutes.js
│ │ └── debugRoutes.js
│ └── server.js
├── .env
├── package.json
├── README.md


---

# 🔧 Installation & Setup

### 1️⃣ Install dependencies
```bash
npm install
 
2️⃣ Setup environment variables

Create a .env file:
 PORT=5000
DATABASE_URL=<NEON_CONNECTION_STRING>
JWT_SECRET=<YOUR_RANDOM_SECRET>
JWT_EXPIRES_IN=90d
NODE_ENV=development

FIREBASE_SERVICE_ACCOUNT=./src/config/firebase-service-account.json

3️⃣ Add Firebase Service Account

Download from Firebase → Project Settings → Service Accounts
Place inside: 
src/config/firebase-service-account.json

4️⃣ Start server
npm run dev


🔐 Authentication Flow
Step 1 — Client signs in with Firebase
POST https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=API_KEY

Response includes:
idToken (Firebase token)

Step 2 — Client sends idToken to backend:
POST /api/auth/firebase/login
Headers:
  x-firebase-id-token: <FIREBASE_ID_TOKEN>
Body:
  { "full_name": "...", "mobile_no": "...", "gender": "M" }

Backend returns:
success: true
token: <BACKEND_JWT>
user: {...}

Step 3 — Backend JWT is used for all protected routes:
Authorization: Bearer <BACKEND_JWT>

🏢 Company Profile APIs
1️⃣ Register profile
POST /api/company/register-profile
Authorization: Bearer <JWT> 

2️⃣ Get logged-in user profile
GET /api/company/my-profile
Authorization: Bearer <JWT>

3️⃣ Update profile
PUT /api/company/update-profile
Authorization: Bearer <JWT>
Body: { field: value } 

🧪 Running Tests
npm test

Test suite includes:

Firebase auth controller (mocked)
Auth middleware (valid/invalid tokens)
Company model operations (mocked DB) 




