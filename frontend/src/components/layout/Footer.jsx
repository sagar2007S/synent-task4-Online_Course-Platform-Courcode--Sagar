import { Link } from "react-router-dom";
import { BookOpen } from "lucide-react";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <div className={styles.logo}>
            <div className={styles.logoIcon}><BookOpen size={16} /></div>
            <span>Courcode</span>
          </div>
          <p className={styles.tagline}>Coding · Innovation · Growth</p>
        </div>
        <div className={styles.links}>
          <Link to="/courses">Courses</Link>
          <Link to="/my-learning">My Learning</Link>
        </div>
        <p className={styles.copy}>© 2026 Courcode. All rights reserved.</p>
      </div>
    </footer>
  );
}
