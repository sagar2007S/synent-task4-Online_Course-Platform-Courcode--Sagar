import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { getAllCourses } from "../services/api";
import CourseCard from "../components/course/CourseCard";
import { ArrowRight, Code2, Rocket, TrendingUp, Star, Users, BookOpen } from "lucide-react";
import styles from "./Home.module.css";

export default function Home() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAllCourses()
      .then(({ data }) => setCourses(data.data?.slice(0, 3) || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className={styles.page}>
      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroBg} />
        <div className={styles.heroGrid} />
        <div className={`container ${styles.heroContent}`}>
          <div className={styles.heroTag}>
            <Rocket size={14} />
            Start your coding journey today
          </div>
          <h1 className={styles.heroTitle}>
            Master Coding.<br />
            <span className={styles.heroGrad}>Build. Grow.</span>
          </h1>
          <p className={styles.heroSub}>
            World-class courses taught by industry experts. From beginner to professional—
            at your pace, on your schedule.
          </p>
          <div className={styles.heroCtas}>
            <Link to="/courses" className="btn btn-primary btn-lg">
              Browse Courses <ArrowRight size={18} />
            </Link>
            <Link to="/register" className="btn btn-ghost btn-lg">
              Join Free
            </Link>
          </div>
          <div className={styles.heroStats}>
            <div className={styles.stat}>
              <span className={styles.statNum}>500+</span>
              <span className={styles.statLabel}>Students</span>
            </div>
            <div className={styles.statDivider} />
            <div className={styles.stat}>
              <span className={styles.statNum}>50+</span>
              <span className={styles.statLabel}>Courses</span>
            </div>
            <div className={styles.statDivider} />
            <div className={styles.stat}>
              <span className={styles.statNum}>4.9★</span>
              <span className={styles.statLabel}>Rating</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className={styles.features}>
        <div className="container">
          <div className={styles.sectionHead}>
            <span className="section-tag"><Code2 size={13} /> Why Courcode</span>
            <h2>Everything you need to succeed</h2>
          </div>
          <div className={styles.featureGrid}>
            {[
              { icon: <BookOpen size={22} />, title: "Structured Curriculum", desc: "Carefully designed learning paths that take you from basics to advanced, step by step." },
              { icon: <Star size={22} />, title: "Expert Instructors", desc: "Learn from professionals who have built real products at top tech companies." },
              { icon: <Users size={22} />, title: "Community Driven", desc: "Join a thriving community of learners, share progress, and grow together." },
              { icon: <TrendingUp size={22} />, title: "Track Progress", desc: "Detailed progress tracking helps you stay on track and celebrate milestones." },
            ].map((f) => (
              <div key={f.title} className={styles.featureCard}>
                <div className={styles.featureIcon}>{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Courses */}
      <section className={styles.popularSection}>
        <div className="container">
          <div className={styles.sectionHead}>
            <span className="section-tag"><Rocket size={13} /> Featured</span>
            <h2>Popular Courses</h2>
          </div>
          {loading ? (
            <div className={styles.loadingGrid}>
              {[1,2,3].map(i => <div key={i} className={styles.skeleton} />)}
            </div>
          ) : courses.length > 0 ? (
            <>
              <div className={styles.courseGrid}>
                {courses.map(c => <CourseCard key={c._id} course={c} />)}
              </div>
              <div className={styles.viewAll}>
                <Link to="/courses" className="btn btn-outline">
                  View All Courses <ArrowRight size={16} />
                </Link>
              </div>
            </>
          ) : (
            <div className="empty-state">
              <BookOpen size={48} />
              <p>Courses coming soon!</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Banner */}
      <section className={styles.cta}>
        <div className="container">
          <div className={styles.ctaCard}>
            <div className={styles.ctaBg} />
            <div className={styles.ctaContent}>
              <h2>Ready to start your journey?</h2>
              <p>Join thousands of students already learning on Courcode.</p>
              <Link to="/register" className="btn btn-ghost btn-lg">
                Get Started Free <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
