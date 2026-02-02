# Full Stack Developer Screening Test  
**Louis Charles International**

This repository contains my solution for the **Full Stack Developer Screening Test**, covering **Legacy PHP refactoring**, **Laravel REST API**, and **Next.js frontend integration**.

---

## 📂 Project Structure

```
.
├── legacy-php/
│   ├── config.php
│   ├── legacy_booking.php
│   └── code_analysis.pdf
│
├── backend/        # Laravel API
│
├── frontend/       # Next.js Dashboard
│
├── docs/
│   ├── SETUP.pdf
│   └── api-docs.md
│
└── README.md
```

---

## 🧩 Part 1: Legacy PHP Refactoring

**Location:** `legacy-php/`

### Files
- `original_booking.php` – Original legacy code
- `refactored_booking.php` – Refactored version
- `code_analysis.pdf` – Issues identified and fixes applied

### Improvements Made
- Prepared statements to prevent SQL injection
- Input validation & sanitization
- Proper error handling
- Improved structure & readability
- Backward compatibility preserved

---

## 🔧 Part 2: Laravel API (Multi-Tenant Booking System)

### Tech Stack
- PHP 8+
- Laravel 10+
- MySQL
- Laravel Sanctum (API Authentication)

---

## 🗄️ Database Configuration

This project uses **two MySQL databases**:

### 1️⃣ main_db
Stores booking and tenant-related data.

### 2️⃣ analytics_db
Stores booking logs and analytics data.

### `.env` Example (Backend)

```env
APP_NAME=BookingAPI
APP_ENV=local
APP_KEY=
APP_DEBUG=true
APP_URL=http://localhost:8000

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=main_db
DB_USERNAME=root
DB_PASSWORD=

ANALYTICS_DB_CONNECTION=mysql
ANALYTICS_DB_HOST=127.0.0.1
ANALYTICS_DB_PORT=3306
ANALYTICS_DB_DATABASE=analytics_db
ANALYTICS_DB_USERNAME=root
ANALYTICS_DB_PASSWORD=
```

---

## 🔐 Authentication

- API authentication is handled using **Laravel Sanctum**
- Requests must include a valid **Bearer token**

```http
Authorization: Bearer {API_TOKEN}
```

---

## 📡 API Endpoints

### Base URL
```
/api/v1
```

### Bookings

| Method | Endpoint | Description |
|------|---------|------------|
| POST | /bookings | Create a new booking |
| GET | /bookings | List bookings (pagination & filters) |
| GET | /bookings/{id} | Get booking details |
| PUT | /bookings/{id} | Update booking |
| DELETE | /bookings/{id} | Cancel booking |

#### Create Booking – Example

```json
{
  "customer_name": "John Doe",
  "email": "john@example.com",
  "booking_date": "2026-02-01",
  "status": "pending"
}
```

---

### Analytics

| Method | Endpoint | Description |
|------|---------|------------|
| GET | /analytics/bookings | Booking analytics summary |

Reads data from **analytics_db**.

---

## ❌ Error Response Format

```json
{
  "success": false,
  "message": "Validation error",
  "errors": {
    "email": ["The email field is required."]
  }
}
```

---

## 🖥️ Part 3: Next.js Frontend

### Environment Variables

```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api/v1
NEXT_PUBLIC_AUTH_TOKEN=
```

---

## ▶️ Running the Project

### Backend
```bash
cd backend
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate
php artisan serve
```

### Frontend
```bash
cd frontend
npm install
cp .env.example .env.local
npm run dev
```

---

## 📄 Documentation
- `legacy-php/code_analysis.pdf`
- `docs/SETUP.pdf`
- `docs/api-docs.md`

---

**Submitted by:**  
**[Your Name]**
