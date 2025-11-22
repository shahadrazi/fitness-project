
---

# 🏋️‍♂️ Fitness Tracker App

A full-stack fitness tracking application built with **Supabase**, **Lovable**, **React**, and **Node.js**.
Users can sign up, log in, view workouts, track completed workouts, and manage their profiles — all with secure authentication and a modern UI.

---

## 🚀 Features

### 🔐 Authentication

* Email + Password Sign Up & Login
* Auto-created user profile
* Secure Row-Level Security (RLS) policies

### 👤 User Profiles

* Stores full name & avatar
* Automatically created on signup
* Only users can view/update their own profile

### 🏃 Workouts

* Browse public workouts
* Filter by category & difficulty
* Detailed workout pages
* Sample workouts preloaded

### 📊 Workout Tracking

* Track completed workouts
* Calories burned & duration
* User-only workout history
* Delete your own workout records

---

## 🗄️ Database Schema (Supabase)

### **profiles**

Stores user information

* `id` (PK, FK → auth.users)
* `full_name`
* `avatar_url`
* `created_at`, `updated_at`

### **workouts**

Static workout library

* `id`
* `name`
* `description`
* `category`
* `duration`
* `difficulty`
* `calories`
* `image_url`
* `exercises` (JSONB)

### **user_workouts**

Tracks completed user workouts

* `user_id`
* `workout_id`
* `completed_at`
* `duration`
* `calories_burned`

---

## 🛡️ Security (RLS)

### Profiles

✔ Users can view/update/insert **only their own profile**.

### Workouts

✔ Public: anyone can read
❌ Only admin can write (server-controlled)

### User Workouts

✔ Users can insert/view/delete **only their own workout history**

---

## 🎨 Frontend (Lovable React)

### Pages Included:

* **Landing Page** (hero section, features)
* **Login / Signup**
* **Dashboard** (workout stats)
* **Workout Library** (browse & filter)
* **Workout Details**
* **Profile Page** (profile + workout history)

### UI Design:

* Orange & pink athletic gradient theme
* Responsive layout
* Smooth animations
* Clean modern cards

---

## 🧪 API Testing (Postman)

Endpoints tested:

* /auth/signup
* /auth/login
* /auth/me
* /profiles/update
* /workouts
* /user-workouts/add
* /user-workouts/history
* /user-workouts/delete

All responses verified for success & RLS behavior.

---

## 🛠️ Technologies Used

### **Backend**

* Supabase (Auth + DB + RLS)
* PostgreSQL
* SQL Triggers & Functions

### **Frontend**

* React
* TailwindCSS
* Supabase JS Client
* Lovable Cloud Deployment

### **Tools**

* Postman
* GitHub
* VSCode

---

## 📦 How to Run

### 1. Clone project

```sh
git clone <your-repo-url>
cd fitness-app
```

### 2. Install dependencies

```sh
npm install
```

### 3. Add Supabase environment vars

Create `.env`:

```
VITE_SUPABASE_URL=your_url
VITE_SUPABASE_ANON_KEY=your_key
```

### 4. Run

```sh
npm run dev
```

---
