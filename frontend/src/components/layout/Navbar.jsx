import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { BookOpen, Menu, X, LogOut, User, LayoutDashboard, ChevronDown } from "lucide-react";
import toast from "react-hot-toast";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    toast.success("Logged out successfully");
    navigate("/login");
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className={styles.navbar}>
      <div className={styles.inner}>
        {/* Logo */}
        <Link to="/" className={styles.logo}>
          <div className={styles.logoIcon}>
            <BookOpen size={18} />
          </div>
          <span className={styles.logoText}>Courcode</span>
        </Link>

        {/* Desktop Nav */}
        <div className={styles.links}>
          <Link to="/courses" className={`${styles.link} ${isActive("/courses") ? styles.active : ""}`}>Courses</Link>
          {user && (
            <Link to="/my-learning" className={`${styles.link} ${isActive("/my-learning") ? styles.active : ""}`}>My Learning</Link>
          )}
          {isAdmin && (
            <Link to="/admin" className={`${styles.link} ${isActive("/admin") ? styles.active : ""}`}>Admin</Link>
          )}
        </div>

        {/* Right side */}
        <div className={styles.right}>
          {user ? (
            <div className={styles.userMenu} onClick={() => setDropdownOpen(!dropdownOpen)}>
              <div className={styles.avatar}>{user.name?.[0]?.toUpperCase() || "U"}</div>
              <span className={styles.userName}>{user.name}</span>
              <ChevronDown size={14} className={dropdownOpen ? styles.chevronUp : ""} />
              {dropdownOpen && (
                <div className={styles.dropdown}>
                  <Link to="/my-learning" className={styles.dropdownItem} onClick={() => setDropdownOpen(false)}>
                    <LayoutDashboard size={15} /> My Learning
                  </Link>
                  {isAdmin && (
                    <Link to="/admin" className={styles.dropdownItem} onClick={() => setDropdownOpen(false)}>
                      <User size={15} /> Admin Panel
                    </Link>
                  )}
                  <hr className={styles.dropdownDivider} />
                  <button className={`${styles.dropdownItem} ${styles.logoutBtn}`} onClick={handleLogout}>
                    <LogOut size={15} /> Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className={styles.authBtns}>
              <Link to="/login" className="btn btn-outline btn-sm">Login</Link>
              <Link to="/register" className="btn btn-primary btn-sm">Get Started</Link>
            </div>
          )}
        </div>

        {/* Mobile toggle */}
        <button className={styles.menuToggle} onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className={styles.mobileMenu}>
          <Link to="/courses" className={styles.mobileLink} onClick={() => setMobileOpen(false)}>Courses</Link>
          {user && <Link to="/my-learning" className={styles.mobileLink} onClick={() => setMobileOpen(false)}>My Learning</Link>}
          {isAdmin && <Link to="/admin" className={styles.mobileLink} onClick={() => setMobileOpen(false)}>Admin</Link>}
          {user ? (
            <button className={`${styles.mobileLink} ${styles.mobileLogout}`} onClick={handleLogout}>Logout</button>
          ) : (
            <>
              <Link to="/login" className={styles.mobileLink} onClick={() => setMobileOpen(false)}>Login</Link>
              <Link to="/register" className={`${styles.mobileLink} ${styles.mobileRegister}`} onClick={() => setMobileOpen(false)}>Get Started</Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}
