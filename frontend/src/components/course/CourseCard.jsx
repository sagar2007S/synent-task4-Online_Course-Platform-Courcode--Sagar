import { Link } from "react-router-dom";
import { BookOpen, IndianRupee, ArrowRight } from "lucide-react";
import styles from "./CourseCard.module.css";

export default function CourseCard({ course }) {
  const colors = ["#00BCD4", "#1565C0", "#0097A7", "#1976D2"];
  const color = colors[course.title?.charCodeAt(0) % colors.length];

  return (
    <Link to={`/courses/${course._id}`} className={styles.card}>
      <div className={styles.thumbnail} style={{ background: `linear-gradient(135deg, ${color}22, ${color}44)` }}>
        <div className={styles.thumbIcon} style={{ color }}>
          <BookOpen size={32} />
        </div>
        <div className={styles.thumbAccent} style={{ background: color }} />
      </div>
      <div className={styles.body}>
        <h3 className={styles.title}>{course.title}</h3>
        {course.description && (
          <p className={styles.desc}>{course.description}</p>
        )}
        <div className={styles.footer}>
          <div className={styles.price}>
            <IndianRupee size={14} />
            <span>{Number(course.price).toLocaleString("en-IN")}</span>
          </div>
          <span className={styles.cta}>
            Explore <ArrowRight size={14} />
          </span>
        </div>
      </div>
    </Link>
  );
}
