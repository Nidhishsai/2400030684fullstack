# Educational Resource Library - Authentication & Role-Based Access Control

## Authentication System Overview

### **How Login Works**

1. **User enters credentials** (email & password)
2. **AuthContext validates** the credentials
3. **User role is determined**:
   - If email is `admin@library.edu` → Role: **admin**
   - For any other valid credentials → Role: **student** or **educator**
4. **User object is created** with the role
5. **Session is stored** in localStorage
6. **Login response includes** the user's role
7. **Role-based redirect** happens:
   - Admin → `/admin` (Admin Dashboard)
   - Student/Educator → `/dashboard` (User Dashboard)

### **How Signup Works**

1. **User fills registration form** (name, email, password, role selection)
2. **AuthContext validates** the input
3. **New user is created** with the selected role (student or educator)
4. **User object is stored** in localStorage
5. **Signup response includes** the user's role
6. **User is redirected** to `/dashboard`

### **How Logout Works**

1. **User clicks logout** in the navbar dropdown
2. **AuthContext clears** the user state
3. **localStorage is cleared** (session removed)
4. **User is redirected** to `/` (Landing Page)
5. **Toast notification** confirms logout

---

## Role-Based Access Control (RBAC)

### **Three User Roles**

#### 1. **Admin** (`role: 'admin'`)
- **Access**: Full system access
- **Permissions**:
  - Upload and manage resources
  - View admin dashboard
  - Edit/delete any resource
  - Manage users
  - View analytics
- **Protected Routes**: Can access all routes including `/admin`

#### 2. **Educator** (`role: 'educator'`)
- **Access**: Standard user access
- **Permissions**:
  - Search and browse resources
  - Download materials
  - Submit reviews and ratings
  - View download history
- **Protected Routes**: Can access `/dashboard`, `/resources`, etc. but NOT `/admin`

#### 3. **Student** (`role: 'student'`)
- **Access**: Standard user access
- **Permissions**: Same as Educator
  - Search and browse resources
  - Download materials
  - Submit reviews and ratings
  - View download history
- **Protected Routes**: Can access `/dashboard`, `/resources`, etc. but NOT `/admin`

---

## Protected Routes Implementation

### **ProtectedRoute Component**
```typescript
// Wraps routes that require authentication
<ProtectedRoute>
  <DashboardLayout />
</ProtectedRoute>

// Admin-only routes
<ProtectedRoute requireAdmin>
  <AdminDashboard />
</ProtectedRoute>
```

### **Protection Logic**
1. **Checks if user is loading** → Shows loading spinner
2. **Checks if authenticated** → Redirects to `/login` if not
3. **Checks admin requirement** → Redirects to `/dashboard` if non-admin tries to access admin route

---

## Session Management

### **LocalStorage**
- Key: `edulib_user`
- Stores: Complete user object (id, name, email, role, avatar)
- **Persists** session across page refreshes
- **Auto-login** on app mount if valid session exists

### **Session Flow**
```
Login → Store in localStorage → Session active
Page Refresh → Read from localStorage → Auto-login
Logout → Clear localStorage → Session ended
```

---

## Navigation Flow

### **Complete User Journey**

```
Landing Page (/)
    ↓
Sign Up (/signup) OR Sign In (/login)
    ↓
Credentials Validated
    ↓
Role Determined (admin / student / educator)
    ↓
    ├─→ Admin → Admin Dashboard (/admin)
    └─→ Student/Educator → User Dashboard (/dashboard)
    ↓
Browse Resources (/resources)
    ↓
View Resource Details (/resource/:id)
    ↓
Download / Review
    ↓
Logout → Landing Page (/)
```

---

## Demo Credentials

### **Admin Access**
- Email: `admin@library.edu`
- Password: `admin`
- Redirects to: `/admin`

### **Student/Educator Access**
- Email: Any valid email
- Password: Any password (3+ characters)
- Redirects to: `/dashboard`

---

## Security Features

✅ **Password validation** (minimum length)
✅ **Email validation** (format check)
✅ **Protected routes** (authentication required)
✅ **Role-based access** (admin-only routes)
✅ **Session persistence** (localStorage)
✅ **Auto-logout** on session clear
✅ **Error handling** with toast notifications
✅ **Loading states** during authentication

---

## Toast Notifications

### **Success Messages**
- ✅ "Welcome back, Admin!" (admin login)
- ✅ "Login successful!" (user login)
- ✅ "Account created successfully!" (signup)
- ✅ "Logged out successfully" (logout)

### **Error Messages**
- ❌ "Please enter both email and password"
- ❌ "Invalid email or password"
- ❌ "Please fill in all fields"
- ❌ "Password must be at least 6 characters"
- ❌ "Passwords do not match"
- ❌ "This email is already registered"

---

## Code Structure

### **Key Files**
- `/src/app/context/AuthContext.tsx` - Authentication logic & state management
- `/src/app/components/LoginPage.tsx` - Login UI & role-based redirect
- `/src/app/components/SignUpPage.tsx` - Registration UI
- `/src/app/components/ProtectedRoute.tsx` - Route protection wrapper
- `/src/app/routes.tsx` - Route configuration with protection
- `/src/app/components/Navbar.tsx` - Logout functionality

---

## Summary

The Educational Resource Library implements a **secure, role-based authentication system** with:

1. **Session-based authentication** using localStorage
2. **Three distinct user roles** (Admin, Educator, Student)
3. **Role-based redirects** after login
4. **Protected routes** with automatic redirects for unauthorized access
5. **Clear user feedback** via toast notifications
6. **Persistent sessions** across page refreshes
7. **Clean logout** with session clearing

The system ensures that:
- **Admins** have full access to all features including resource management
- **Regular users** can search, browse, and download resources
- **Unauthenticated users** are redirected to login
- **Non-admin users** cannot access admin-only features
