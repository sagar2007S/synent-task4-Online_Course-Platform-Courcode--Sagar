import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getAllCourses, addCourse, updateCourse, deleteCourse } from "../services/api";
import { Plus, Edit2, Trash2, BookOpen, X, Check } from "lucide-react";
import toast from "react-hot-toast";
import styles from "./Admin.module.css";

const EMPTY_FORM = { title: "", description: "", price: "" };

export default function Admin() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [submitting, setSubmitting] = useState(false);

  const fetchCourses = () => {
    getAllCourses()
      .then(({ data }) => setCourses(data.data || []))
      .catch(() => toast.error("Failed to load courses"))
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchCourses(); }, []);

  const openCreate = () => { setForm(EMPTY_FORM); setEditId(null); setShowModal(true); };
  const openEdit = (course) => {
    setForm({ title: course.title, description: course.description || "", price: course.price });
    setEditId(course._id);
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (editId) {
        await updateCourse(editId, form);
        toast.success("Course updated!");
      } else {
        await addCourse(form);
        toast.success("Course created!");
      }
      setShowModal(false);
      fetchCourses();
    } catch (err) {
      toast.error(err.response?.data?.message || "Operation failed");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id, title) => {
    if (!confirm(`Delete "${title}"? This cannot be undone.`)) return;
    try {
      await deleteCourse(id);
      toast.success("Course deleted");
      fetchCourses();
    } catch (err) {
      toast.error(err.response?.data?.message || "Delete failed");
    }
  };

  return (
    <div className={`container ${styles.page} page-enter`}>
      <div className={styles.header}>
        <div>
          <span className="section-tag">Admin Panel</span>
          <h1>Course Management</h1>
          <p>Create, edit, and manage your courses</p>
        </div>
        <button className="btn btn-primary" onClick={openCreate}>
          <Plus size={16} /> Add Course
        </button>
      </div>

      {loading ? (
        <div className={styles.skeleton} />
      ) : courses.length === 0 ? (
        <div className="empty-state">
          <BookOpen size={52} />
          <h3>No courses yet</h3>
          <button className="btn btn-primary" onClick={openCreate}>Create your first course</button>
        </div>
      ) : (
        <div className={styles.table}>
          <div className={styles.tableHead}>
            <span>Course</span>
            <span>Price (₹)</span>
            <span>Actions</span>
          </div>
          {courses.map(course => (
            <div key={course._id} className={styles.tableRow}>
              <div className={styles.courseInfo}>
                <div className={styles.courseIcon}><BookOpen size={18} /></div>
                <div>
                  <Link to={`/courses/${course._id}`} className={styles.courseTitle}>{course.title}</Link>
                  {course.description && (
                    <p className={styles.courseDesc}>{course.description}</p>
                  )}
                </div>
              </div>
              <div className={styles.price}>₹{Number(course.price).toLocaleString("en-IN")}</div>
              <div className={styles.actions}>
                <Link to={`/admin/courses/${course._id}`} className="btn btn-outline btn-sm">
                  Manage
                </Link>
                <button className="btn btn-outline btn-sm" onClick={() => openEdit(course)}>
                  <Edit2 size={14} />
                </button>
                <button className="btn btn-danger btn-sm" onClick={() => handleDelete(course._id, course.title)}>
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className={styles.overlay} onClick={() => setShowModal(false)}>
          <div className={styles.modal} onClick={e => e.stopPropagation()}>
            <div className={styles.modalHeader}>
              <h3>{editId ? "Edit Course" : "Create Course"}</h3>
              <button className={styles.closeBtn} onClick={() => setShowModal(false)}>
                <X size={18} />
              </button>
            </div>
            <form onSubmit={handleSubmit} className={styles.modalForm}>
              <div className="form-group">
                <label className="form-label">Title *</label>
                <input
                  className="form-input"
                  placeholder="e.g. Full Stack Web Development"
                  value={form.title}
                  onChange={e => setForm({ ...form, title: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Description</label>
                <textarea
                  className="form-input"
                  rows={3}
                  placeholder="What will students learn?"
                  value={form.description}
                  onChange={e => setForm({ ...form, description: e.target.value })}
                  style={{ resize: "vertical" }}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Price (₹) *</label>
                <input
                  type="number"
                  className="form-input"
                  placeholder="999"
                  min="0"
                  value={form.price}
                  onChange={e => setForm({ ...form, price: e.target.value })}
                  required
                />
              </div>
              <div className={styles.modalFooter}>
                <button type="button" className="btn btn-outline" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary" disabled={submitting}>
                  {submitting ? <span className="spinner" /> : <><Check size={15} /> {editId ? "Update" : "Create"}</>}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
