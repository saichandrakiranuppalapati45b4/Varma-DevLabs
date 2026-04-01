# Task List & Database Schema

## Project: Varma DevLabs Website

---

# 🧩 1. Task List

## 🔹 Phase 1: Setup
- Initialize React + Vite project
- Install Tailwind CSS
- Install dependencies:
  - React Router
  - Framer Motion
  - Supabase client
- Setup folder structure

---

## 🔹 Phase 2: UI Development

### Navbar
- Sticky navigation
- Responsive menu

### Hero Section
- Full-screen layout
- Background image + overlay
- CTA buttons

### About Section
- Split layout
- Glass card UI

### Services Section
- Card grid
- Hover animations

### Projects Section
- Dynamic grid
- Fetch from database

### Testimonials
- Slider UI

### Contact Section
- Form UI
- Input validation

### Footer
- Links + branding

---

## 🔹 Phase 3: Supabase Integration

- Setup Supabase project
- Connect frontend to Supabase
- Fetch projects data
- Store contact form submissions

---

## 🔹 Phase 4: Admin Panel (Optional)

- Implement authentication
- Add project CRUD operations
- View contact messages

---

## 🔹 Phase 5: Animations

- Scroll animations
- Hover effects
- Page transitions

---

## 🔹 Phase 6: Optimization

- Image optimization
- Lazy loading
- Performance testing

---

## 🔹 Phase 7: Deployment

- Deploy frontend (Vercel / Netlify)
- Connect Supabase production DB

---

# 🗄️ 2. Database Schema

## 🔹 Projects Table

| Field        | Type      | Description              |
|--------------|----------|--------------------------|
| id           | UUID     | Primary key              |
| title        | TEXT     | Project title            |
| description  | TEXT     | Project details          |
| image_url    | TEXT     | Image link               |
| tech_stack   | TEXT     | Technologies used        |
| live_link    | TEXT     | Live project URL         |
| created_at   | TIMESTAMP| Creation date            |

---

## 🔹 Contacts Table

| Field      | Type      | Description              |
|------------|----------|--------------------------|
| id         | UUID     | Primary key              |
| name       | TEXT     | User name                |
| email      | TEXT     | User email               |
| message    | TEXT     | Message content          |
| created_at | TIMESTAMP| Submission date          |

---

## 🔹 Admin Users (Optional)

| Field      | Type      | Description              |
|------------|----------|--------------------------|
| id         | UUID     | Primary key              |
| email      | TEXT     | Admin email              |
| role       | TEXT     | Role (admin)             |

---

# ✅ Conclusion

This document outlines the development tasks and database structure required to build the Varma DevLabs website efficiently.
