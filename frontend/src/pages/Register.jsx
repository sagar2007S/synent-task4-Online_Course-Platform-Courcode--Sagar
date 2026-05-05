import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Mail, Lock, User, Eye, EyeOff, BookOpen } from "lucide-react";
import toast from "react-hot-toast";
import styles from "./Auth.module.css";

export default function Register() {
  const { register, loading } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [showPass, setShowPass] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }
    const res = await register(form);
    if (res.success) {
      toast.success("Account created! Please sign in.");
      navigate("/login");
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
          <h1>Start your coding journey today</h1>
          <p>Join our community of learners and get access to world-class courses taught by industry experts.</p>
          <div className={styles.perks}>
            {["Lifetime course access", "PDF notes & resources", "Track your progress", "Certificate on completion"].map(p => (
              <div key={p} className={styles.perk}>
                <div className={styles.perkDot} />
                {p}
              </div>
            ))}
          </div>
          <div className={styles.decorCircle} />
          <div className={styles.decorCircle2} />
        </div>
      </div>

      <div className={styles.right}>
        <div className={styles.formBox}>
          <div className={styles.formHeader}>
            <h2>Create Account</h2>
            <p>Already have an account? <Link to="/login" className={styles.authLink}>Sign in</Link></p>
          </div>

          <form onSubmit={handleSubmit} className={styles.form}>
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <div className={styles.inputWrap}>
                <User size={16} className={styles.inputIcon} />
                <input
                  type="text"
                  className={`form-input ${styles.hasIcon}`}
                  placeholder="Your name"
                  value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })}
                  required
                />
              </div>
            </div>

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
                  placeholder="Min. 6 characters"
                  value={form.password}
                  onChange={e => setForm({ ...form, password: e.target.value })}
                  required
                />
                <button type="button" className={styles.eyeBtn} onClick={() => setShowPass(!showPass)}>
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: "100%", justifyContent: "center", marginTop: 8 }} disabled={loading}>
              {loading ? <span className="spinner" /> : "Create Account"}
            </button>

            <p className={styles.terms}>
              By signing up, you agree to our <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a>.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
