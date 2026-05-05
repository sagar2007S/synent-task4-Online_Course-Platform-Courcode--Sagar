# Courcode Frontend

React + Vite frontend for the Courcode e-learning platform.

## Quick Start

### 1. Install dependencies
```bash
npm install
```

### 2. Configure environment
```bash
cp .env.example .env
```
Edit `.env`:
```
VITE_API_BASE_URL=http://localhost:4000/api/v1
VITE_RAZORPAY_KEY_ID=rzp_test_YOUR_KEY_HERE
```

### 3. Start dev server
```bash
npm run dev
# Opens at http://localhost:5173
```

### 4. Build for production
```bash
npm run build
```

---

## Project Structure

```
src/
├── components/
│   ├── course/CourseCard.jsx       # Reusable course card
│   ├── layout/Navbar.jsx           # Sticky nav with auth-aware dropdown
│   ├── layout/Footer.jsx
│   └── ui/ProtectedRoute.jsx       # Route guards (auth / admin / guest)
├── context/AuthContext.jsx         # Global auth state
├── pages/
│   ├── Home.jsx                    # Landing page
│   ├── Login.jsx / Register.jsx    # Auth forms
│   ├── ForgotPassword.jsx          # Password reset request
│   ├── ResetPassword.jsx           # Set new password via token
│   ├── Courses.jsx                 # Browse all courses
│   ├── CourseDetail.jsx            # Course info + Razorpay checkout
│   ├── MyLearning.jsx              # Enrolled courses + progress
│   ├── Learn.jsx                   # Video player + lecture sidebar
│   ├── Admin.jsx                   # Admin: course CRUD
│   └── AdminCourse.jsx             # Admin: sections + lectures manager
├── services/api.js                 # All Axios API calls
├── App.jsx                         # Routes + layout
└── index.css                       # Global styles + CSS variables
```

---

## API Map (src/services/api.js)

| Function | Route |
|---|---|
| registerUser | POST /user/register |
| loginUser | POST /user/login |
| logoutUser | POST /user/logout |
| forgotPassword | POST /user/forgot-password |
| resetPassword | POST /user/reset-password/:token |
| getAllCourses | GET /course |
| getCourse | GET /course/:courseId |
| getCourseContent | GET /course/:courseId/content |
| addCourse / updateCourse / deleteCourse | POST/PATCH/DELETE /course |
| addSection / updateSection / deleteSection | POST/PATCH/DELETE /sections |
| addLecture / updateLecture / deleteLecture | POST/PATCH/DELETE /lectures |
| watchLecture | GET /lectures/:lectureId |
| markLectureComplete | POST /lectures/mark-complete/:lectureId |
| createOrder | POST /payment/:courseId |
| verifyPayment | POST /payment/verify |
| getMyCourses | GET /learning/my-courses |

> Adjust route paths in api.js if your backend differs.

---

## Important Notes

- Auth uses **httpOnly cookies** — backend must set `ORIGIN=http://localhost:5173` in its .env
- Admin panel is only accessible for users with `role: "admin"`
- Razorpay test keys from: Razorpay Dashboard → Settings → API Keys
