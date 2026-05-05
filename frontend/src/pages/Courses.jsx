import { useState, useEffect } from "react";
import { getAllCourses } from "../services/api";
import CourseCard from "../components/course/CourseCard";
import { Search, BookOpen, SlidersHorizontal } from "lucide-react";
import styles from "./Courses.module.css";

export default function Courses() {
  const [courses, setCourses] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    getAllCourses()
      .then(({ data }) => {
        setCourses(data.data || []);
        setFiltered(data.data || []);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    const q = search.toLowerCase();
    setFiltered(courses.filter(c =>
      c.title?.toLowerCase().includes(q) ||
      c.description?.toLowerCase().includes(q)
    ));
  }, [search, courses]);

  return (
    <div className={`container ${styles.page} page-enter`}>
      <div className={styles.header}>
        <div>
          <span className="section-tag"><BookOpen size={13} /> All Courses</span>
          <h1 className={styles.title}>Explore Our Courses</h1>
          <p className={styles.sub}>Discover {courses.length} courses to level up your skills</p>
        </div>
        <div className={styles.searchWrap}>
          <Search size={18} className={styles.searchIcon} />
          <input
            type="text"
            className={`form-input ${styles.searchInput}`}
            placeholder="Search courses..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
      </div>

      {loading ? (
        <div className={styles.grid}>
          {[1,2,3,4,5,6].map(i => (
            <div key={i} className={styles.skeleton} />
          ))}
        </div>
      ) : filtered.length > 0 ? (
        <div className={styles.grid}>
          {filtered.map(c => <CourseCard key={c._id} course={c} />)}
        </div>
      ) : (
        <div className="empty-state">
          <BookOpen size={52} />
          <h3>No courses found</h3>
          <p>{search ? `No results for "${search}"` : "No courses available yet."}</p>
        </div>
      )}
    </div>
  );
}
