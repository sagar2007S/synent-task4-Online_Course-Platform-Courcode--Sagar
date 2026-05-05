import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getMyCourses } from "../services/api";
import { BookOpen, TrendingUp, Play, ArrowRight } from "lucide-react";
import styles from "./MyLearning.module.css";

export default function MyLearning() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getMyCourses()
      .then(({ data }) => setCourses(data.data?.result || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) return (
    <div className={`container ${styles.page}`}>
      <div className={styles.grid}>
        {[1,2,3].map(i => <div key={i} className={styles.skeleton} />)}
      </div>
    </div>
  );

  return (
    <div className={`container ${styles.page} page-enter`}>
      <div className={styles.header}>
        <span className="section-tag"><TrendingUp size={13} /> Dashboard</span>
        <h1>My Learning</h1>
        <p>Track your progress and continue where you left off</p>
      </div>

      {courses.length === 0 ? (
        <div className="empty-state">
          <BookOpen size={56} />
          <h3>No courses yet</h3>
          <p>Enroll in a course to start your learning journey!</p>
          <Link to="/courses" className="btn btn-primary">Browse Courses</Link>
        </div>
      ) : (
        <div className={styles.grid}>
          {courses.map(({ course, progress, completedLectures, totalLectures }) => (
            <div key={course._id} className={styles.card}>
              <div className={styles.cardTop}>
                <div className={styles.cardIcon}>
                  <BookOpen size={24} />
                </div>
                <div className={styles.cardBadge}>
                  <span>{Math.round(progress)}% complete</span>
                </div>
              </div>

              <div className={styles.cardBody}>
                <h3 className={styles.courseTitle}>{course.title}</h3>
                {course.description && (
                  <p className={styles.courseDesc}>{course.description}</p>
                )}
              </div>

              <div className={styles.cardFooter}>
                <div>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${progress}%` }} />
                  </div>
                  <p className={styles.progressLabel}>
                    {completedLectures} / {totalLectures} lectures completed
                  </p>
                </div>

                <Link
                  to={`/learn/${course._id}`}
                  className="btn btn-primary btn-sm"
                  style={{ flexShrink: 0 }}
                >
                  <Play size={14} />
                  {completedLectures === 0 ? "Start" : "Continue"}
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
