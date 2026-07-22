# 🎉 EventCraft - Premium Event Management & Planning Platform

**EventCraft** is a complete, production-ready, full-stack Event Management Web Application built with a modern, glassmorphism frontend and a Django REST Framework backend.

---

## ✨ Features

### 🎨 Frontend Web Application
- **Hero & Navigation**: Glassmorphism sticky navbar with theme toggle (Dark/Light mode) and smooth section scrolling.
- **8 Event Categories**: Weddings, Birthdays, Corporate Galas, Engagements, Baby Showers, House Warmings, Anniversaries, and College Fests.
- **15 Dedicated Services**: Full detailed pages with feature checklists and pricing for Decoration, Photography, Videography, Food Catering, Music, Live DJ, etc.
- **Itemized Package Tiers**: Silver (₹25,000), Gold (₹65,000), and Platinum (₹1,50,000) packages with complete feature breakdowns.
- **Detailed Customer Reservation Form**: Captures customer name, email, phone, venue name & city, event category, package tier, event date & timing, expected guest count, budget, address, special instructions, and inspiration image link.
- **Previous Work Portfolio Gallery**: Interactive showcase categorized across all 8 event types with category filter tabs and a high-resolution Lightbox photo viewer.

### 🔒 Admin Security & Operations Portal
- **Admin Password Gate**: Restricted login modal (`admin@eventcraft.com` / `admin123`). Unauthorized customers cannot access the admin panel.
- **Real-Time Booking Management**: Approve pending bookings (`Pending` ➔ `Confirmed`), mark completed, or cancel bookings in 1-click.
- **Dynamic Revenue Analytics**: Real confirmed revenue starts at ₹0 and updates automatically upon booking approval.
- **Admin Portfolio Control Desk**:
  - **Publish New Work**: Upload event photos, assign categories, and publish directly to the public Previous Work portfolio.
  - **Delete Work**: 1-click delete button to remove obsolete previous work photos from the website gallery.

### ⚙️ Django REST Framework Backend
- **Custom User Model**: `AbstractUser` email-based authentication with SimpleJWT token support.
- **Database Models**: Users, Events, Facilities, Packages, Gallery Images, Bookings, Payments, Reviews, Testimonials, and Contact Messages.
- **Database Seeder**: `python manage.py seed_data` script pre-populating database models with realistic sample data.

---

## 🛠️ Technology Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend** | HTML5, Vanilla CSS3 (Glassmorphism, CSS Custom Variables), JavaScript ES6+ |
| **Backend** | Python 3, Django 5.x, Django REST Framework (DRF) |
| **Database** | SQLite (Development / Production ready) |
| **Authentication** | Django SimpleJWT (JSON Web Tokens) & Admin Session Security |

---

## 🚀 Getting Started

### Prerequisites
- Python 3.10+
- Git

---

### 1️⃣ Backend Setup (Django REST API)

1. Open terminal and navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install Python dependencies:
   ```bash
   pip install django djangorestframework django-cors-headers djangorestframework-simplejwt
   ```

3. Run database migrations:
   ```bash
   python manage.py makemigrations
   python manage.py migrate
   ```

4. Populate seed data (creates events, packages, facilities, admin user, and sample customer):
   ```bash
   python manage.py seed_data
   ```

5. Start the Django server:
   ```bash
   python manage.py runserver 8000
   ```
   > 🌐 Django REST API: `http://127.0.0.1:8000/api/`  
   > ⚙️ Django Superuser Admin: `http://127.0.0.1:8000/admin/`

---

### 2️⃣ Frontend Setup (Web App)

1. In a new terminal window, navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Start a lightweight HTTP web server:
   ```bash
   python -m http.server 3000
   ```

3. Open your browser and navigate to:
   ```text
   http://localhost:3000
   ```

---

## 🔑 Default Credentials

### ⚡ Website Admin Portal (`🔒 Admin Portal` button)
- **Admin Email**: `admin@eventcraft.com`
- **Admin Password**: `admin123`

### 👤 Demo Customer Account
- **Customer Email**: `john@example.com`
- **Customer Password**: `user123`

---

## 📂 Project Structure

```text
event_management_app/
├── .gitignore
├── README.md
├── backend/
│   ├── manage.py
│   ├── backend/
│   │   ├── settings.py
│   │   ├── urls.py
│   │   └── wsgi.py
│   └── api/
│       ├── models.py
│       ├── serializers.py
│       ├── views.py
│       ├── urls.py
│       └── management/
│           └── commands/
│               └── seed_data.py
└── frontend/
    ├── index.html
    ├── styles/
    │   └── main.css
    ├── src/
    │   └── api.js
    └── assets/
        └── gallery/
            ├── college_fest_confetti.jpg
            ├── grand_wedding_stage.jpg
            ├── corporate_gala_dining.jpg
            ├── mandap_wedding_ritual.jpg
            └── garden_gazebo_ceremony.jpg
```

---

## 📡 REST API Reference

| Endpoint | Method | Description |
| :--- | :--- | :--- |
| `/api/token/` | `POST` | Obtain JWT Auth Tokens (Access & Refresh) |
| `/api/events/` | `GET` | List all 8 event categories and pricing |
| `/api/facilities/` | `GET` | List event facilities checklist |
| `/api/packages/` | `GET` | List Silver, Gold, and Platinum packages |
| `/api/bookings/` | `GET / POST` | Retrieve or create customer event bookings |
| `/api/gallery/` | `GET` | Retrieve gallery portfolio images |

---

## 📄 License
This project is licensed under the MIT License.
