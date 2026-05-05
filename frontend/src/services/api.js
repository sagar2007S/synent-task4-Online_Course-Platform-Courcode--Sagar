import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:4000/api/v1";

export const api = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
  headers: { "Content-Type": "application/json" },
});

// ─── Auth / User ───────────────────────────────────────────────────────────
export const registerUser = (data) => api.post("/user/registeruser", data);
export const loginUser = (data) => api.post("/user/loginuser", data);
export const logoutUser = () => api.post("/user/logout");
export const forgotPassword = (data) => api.post("/user/forgotpassword", data);
export const resetPassword = (token, data) => api.post(`/user/reset-password/${token}`, data);
export const refreshToken = () => api.post("/user/refresh-access-token");

// ─── Courses ───────────────────────────────────────────────────────────────
export const getAllCourses = () => api.get("/course/getAllCourses");//yet to made 
export const getCourse = (courseId) => api.get(`/course/get-course/${courseId}`);
export const getCourseContent = (courseId) => api.get(`/learning/course-content/${courseId}`);
export const addCourse = (data) => api.post("/course/create-course", data);
export const updateCourse = (id, data) => api.patch(`/course/update-course/${id}`, data);
export const deleteCourse = (id) => api.delete(`/course/delete-course/${id}`);
export const trackProgress = (courseId) => api.get(`/learning/course-progress/${courseId}`);

// ─── Sections ──────────────────────────────────────────────────────────────
export const addSection = (courseId, data) => api.post(`/sections/add-section/${courseId}`, data);
export const updateSection = (sectionId, data) => api.patch(`/sections/update-section/${sectionId}`, data);
export const deleteSection = (sectionId) => api.delete(`/sections/delete-section/${sectionId}`);

// ─── Lectures ──────────────────────────────────────────────────────────────
export const addLecture = (sectionId, formData) =>
  api.post(`/lectures/add-lecture/${sectionId}`, formData, { headers: { "Content-Type": "multipart/form-data" } });
export const updateLecture = (lectureId, data) => api.patch(`/lectures/update-lecture/${lectureId}`, data);
export const deleteLecture = (lectureId) => api.delete(`/lectures/delete-lecture/${lectureId}`);
export const watchLecture = (lectureId) => api.get(`/learning/watch-lecture/${lectureId}`);
export const markLectureComplete = (lectureId) => api.post(`/learning/mark-complete/${lectureId}`);

// ─── Enrollment ────────────────────────────────────────────────────────────
export const enrollInCourse = (courseId) => api.post(`/enrollment/course-enrollemnt/${courseId}`);

// ─── Payment ───────────────────────────────────────────────────────────────
export const createOrder = (courseId) => api.post(`/payment/create-order/${courseId}`);
export const verifyPayment = (data) => api.post("/payment/verify", data);

// ─── Learning ──────────────────────────────────────────────────────────────
export const getMyCourses = () => api.get("/learning/my-courses");
