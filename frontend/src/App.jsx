import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { AuthProvider } from "./context/AuthContext";
import { ProtectedRoute, AdminRoute, GuestRoute } from "./components/ui/ProtectedRoute";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import Courses from "./pages/Courses";
import CourseDetail from "./pages/CourseDetail";
import MyLearning from "./pages/MyLearning";
import Learn from "./pages/Learn";
import Admin from "./pages/Admin";
import AdminCourse from "./pages/AdminCourse";

function Layout({ children, hideFooter }) {
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <Navbar />
      <main style={{ flex: 1 }}>{children}</main>
      {!hideFooter && <Footer />}
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "0.9rem",
              borderRadius: "10px",
              border: "1px solid #E2E8F0",
              boxShadow: "0 4px 16px rgba(13,27,62,0.10)",
            },
            success: { iconTheme: { primary: "#00BCD4", secondary: "#fff" } },
          }}
        />
        <Routes>
          {/* Public */}
          <Route path="/" element={<Layout><Home /></Layout>} />
          <Route path="/courses" element={<Layout><Courses /></Layout>} />
          <Route path="/courses/:courseId" element={<Layout><CourseDetail /></Layout>} />

          {/* Guest only */}
          <Route path="/login" element={<GuestRoute><Login /></GuestRoute>} />
          <Route path="/register" element={<GuestRoute><Register /></GuestRoute>} />
          <Route path="/forgot-password" element={<GuestRoute><ForgotPassword /></GuestRoute>} />
          <Route path="/reset-password/:token" element={<GuestRoute><ResetPassword /></GuestRoute>} />

          {/* Protected */}
          <Route path="/my-learning" element={
            <ProtectedRoute><Layout><MyLearning /></Layout></ProtectedRoute>
          } />
          <Route path="/learn/:courseId" element={
            <ProtectedRoute><Layout hideFooter><Learn /></Layout></ProtectedRoute>
          } />

          {/* Admin */}
          <Route path="/admin" element={
            <AdminRoute><Layout><Admin /></Layout></AdminRoute>
          } />
          <Route path="/admin/courses/:courseId" element={
            <AdminRoute><Layout><AdminCourse /></Layout></AdminRoute>
          } />

          {/* 404 */}
          <Route path="*" element={
            <Layout>
              <div className="container" style={{ padding: "120px 24px", textAlign: "center" }}>
                <h1 style={{ fontSize: "4rem", color: "var(--cyan)" }}>404</h1>
                <h2 style={{ marginTop: 16 }}>Page Not Found</h2>
                <p style={{ color: "var(--text-muted)", marginTop: 8 }}>The page you're looking for doesn't exist.</p>
                <a href="/" className="btn btn-primary" style={{ marginTop: 24, display: "inline-flex" }}>Go Home</a>
              </div>
            </Layout>
          } />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
