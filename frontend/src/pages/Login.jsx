import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Mail, Lock, Eye, EyeOff, BookOpen } from "lucide-react";
import toast from "react-hot-toast";
import styles from "./Auth.module.css";

export default function Login() {
  const { login, loading } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [showPass, setShowPass] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await login(form);
    if (res.success) {
      toast.success("Welcome back!");
      navigate("/courses");
    } else {
      toast.error(res.message);
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.left}>
        <div className={styles.leftContent}>
          <div className={styles.leftLogo}>
            <div className={styles.logoIcon}><BookOpen size={20} /></div>
            <span>Courcode</span>
          </div>
          <h1>Welcome back to your learning journey</h1>
          <p>Continue where you left off. Thousands of students are already building their future.</p>
          <div className={styles.decorCircle} />
          <div className={styles.decorCircle2} />
        </div>
      </div>

      <div className={styles.right}>
        <div className={styles.formBox}>
          <div className={styles.formHeader}>
            <h2>Sign In</h2>
            <p>Don't have an account? <Link to="/register" className={styles.authLink}>Create one</Link></p>
          </div>

          <form onSubmit={handleSubmit} className={styles.form}>
            <div className="form-group">
              <label className="form-label">Email</label>
              <div className={styles.inputWrap}>
                <Mail size={16} className={styles.inputIcon} />
                <input
                  type="email"
                  className={`form-input ${styles.hasIcon}`}
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={e => setForm({ ...form, email: e.target.value })}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Password</label>
              <div className={styles.inputWrap}>
                <Lock size={16} className={styles.inputIcon} />
                <input
                  type={showPass ? "text" : "password"}
                  className={`form-input ${styles.hasIcon} ${styles.hasTrail}`}
                  placeholder="••••••••"
                  value={form.password}
                  onChange={e => setForm({ ...form, password: e.target.value })}
                  required
                />
                <button type="button" className={styles.eyeBtn} onClick={() => setShowPass(!showPass)}>
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <div className={styles.forgotWrap}>
              <Link to="/forgot-password" className={styles.forgotLink}>Forgot password?</Link>
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: "100%", justifyContent: "center" }} disabled={loading}>
              {loading ? <span className="spinner" /> : "Sign In"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
