# 🎓 CourCode Backend (LMS Platform)

A scalable full stack saas platform for an online course platform built using **Node.js, Express, MongoDB**, and **Razorpay integration**. This project supports full course management, secure authentication, enrollment, and progress tracking.

---

## 🚀 Features

### 🔐 Authentication & Authorization

* JWT-based authentication (Access + Refresh Tokens)
* Role-based access control (Admin / User)
* Secure password hashing using bcrypt
* Forgot & Reset Password functionality

---

### 📚 Course Management (Admin)

* Create, update, delete courses
* Add sections and lectures
* Upload videos & PDFs via Cloudinary
* Structured course content delivery

---

### 💳 Payments & Enrollment

* Razorpay payment integration (Test Mode)
* Order creation & payment verification
* Enrollment system after successful payment

---

### 🎥 Learning System

* Watch lectures (protected routes)
* Section → Lecture structured API
* Mark lecture as completed
* Course progress tracking

---

### 📊 Student Features

* Get enrolled courses
* Track progress per course
* Secure access to purchased content

---

## 🛠️ Tech Stack

* **Frontend:** React.js
* **Backend:** Node.js, Express.js
* **Database:** MongoDB + Mongoose
* **Authentication:** JWT
* **File Upload:** Multer + Cloudinary
* **Payments:** Razorpay

---

## 📂 Project Structure

```bash
controllers/
routes/
models/
middlewares/
utils/
```

---

## ⚙️ Environment Variables

Create a `.env` file:

```env
PORT=4000
MONGO_URI=your_mongodb_connection

ACCESS_TOKEN_SECRET=your_secret
ACCESS_TOKEN_EXPIRY=1d

REFRESH_TOKEN_SECRET=your_secret
REFRESH_TOKEN_EXPIRY=7d

CLOUDINARY_CLOUDNAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

RAZORPAY_KEY_ID=your_key
RAZORPAY_KEY_SECRET=your_secret
```

---

## 📌 API Highlights

### Auth

* `POST /api/v1/user/register`
* `POST /api/v1/user/login`

### Course

* `POST /api/v1/course/create`
* `GET /api/v1/course/:courseId`

### Learning

* `GET /api/v1/course-content/:courseId`
* `GET /api/v1/watch-lecture/:lectureId`
* `POST /api/v1/mark-complete/:lectureId`
* `GET /api/v1/course-progress/:courseId`
* `GET /api/v1/my-courses`

---

## 🔒 Security Features

* Protected routes using JWT middleware
* Role-based authorization for admin actions
* Enrollment-based access control for course content

---

## 🧠 Architecture Overview

* Modular MVC structure
* Separation of concerns (auth, course, learning, payment)
* Scalable schema design for LMS systems

---

## 📈 Project Status

This project includes all **core LMS features**:

* Authentication ✅
* Course Management ✅
* Payment Integration ✅
* Content Delivery ✅
* Progress Tracking ✅

Additional features like analytics, certificates, and resume learning can be added in future iterations.

---

🔑 Test Credentials

You can use the following credentials for testing:

Admin

Email: courcodeinfo@gmail.com
Password: admin123

⚠️ These are test credentials for demo purposes only.

---

## 🧑‍💻 Author

Sagar Baryekar

---

## 📄 License

This project is for educational and internship purposes.
