import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import {
  getCourse, addSection, updateSection, deleteSection,
  addLecture, updateLecture, deleteLecture
} from "../services/api";
import { Plus, Trash2, Edit2, X, Check, ChevronDown, ChevronUp, Upload, ArrowLeft } from "lucide-react";
import toast from "react-hot-toast";
import styles from "./AdminCourse.module.css";

export default function AdminCourse() {
  const { courseId } = useParams();
  const [course, setCourse] = useState(null);
  const [sections, setSections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openSection, setOpenSection] = useState(null);

  // Section modal
  const [sectionModal, setSectionModal] = useState(false);
  const [sectionEdit, setSectionEdit] = useState(null);
  const [sectionForm, setSectionForm] = useState({ title: "", order: "" });

  // Lecture modal
  const [lectureModal, setLectureModal] = useState(null); // sectionId
  const [lectureEdit, setLectureEdit] = useState(null);
  const [lectureForm, setLectureForm] = useState({ title: "", description: "" });
  const [videoFile, setVideoFile] = useState(null);
  const [pdfFile, setPdfFile] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const load = async () => {
    try {
      const { data } = await getCourse(courseId);
      console.log(data.data)
      setCourse(data.data);
      
      setSections(data.data.sections || []);
      console.log(sections)
    } catch {
      toast.error("Failed to load course");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, [courseId]);

  const handleSectionSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (sectionEdit) {
        await updateSection(sectionEdit, sectionForm);
        toast.success("Section updated");
        setSections(prev => prev.map(s => s._id === sectionEdit ? { ...s, ...sectionForm } : s));
      } else {
        const { data } = await addSection(courseId, { ...sectionForm, order: Number(sectionForm.order) || sections.length + 1 });
        toast.success("Section added");
        setSections(prev => [...prev, { ...data.data, lectures: [] }]);
      }
      setSectionModal(false);
      setSectionForm({ title: "", order: "" });
      setSectionEdit(null);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteSection = async (id) => {
    if (!confirm("Delete section and all its lectures?")) return;
    try {
      await deleteSection(id);
      setSections(prev => prev.filter(s => s._id !== id));
      toast.success("Section deleted");
    } catch { toast.error("Delete failed"); }
  };

  const handleLectureSubmit = async (e) => {
    e.preventDefault();
    if (!lectureEdit && !videoFile) { toast.error("Video is required"); return; }
    setSubmitting(true);
    try {
      if (lectureEdit) {
        await updateLecture(lectureEdit, lectureForm);
        setSections(prev => prev.map(s => ({
          ...s,
          lectures: s.lectures?.map(l => l._id === lectureEdit ? { ...l, ...lectureForm } : l)
        })));
        toast.success("Lecture updated");
      } else {
        const fd = new FormData();
        fd.append("title", lectureForm.title);
        fd.append("description", lectureForm.description);
        if (videoFile) fd.append("video", videoFile);
        if (pdfFile) fd.append("pdfNotes", pdfFile);
        const { data } = await addLecture(lectureModal, fd);
        const newLecture = data.data.lecture;
        setSections(prev => prev.map(s => s._id === lectureModal
          ? { ...s, lectures: [...(s.lectures || []), newLecture] }
          : s
        ));
        toast.success("Lecture added");
      }
      setLectureModal(null);
      setLectureEdit(null);
      setLectureForm({ title: "", description: "" });
      setVideoFile(null);
      setPdfFile(null);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteLecture = async (sectionId, lectureId) => {
    if (!confirm("Delete this lecture?")) return;
    try {
      await deleteLecture(lectureId);
      setSections(prev => prev.map(s => s._id === sectionId
        ? { ...s, lectures: s.lectures.filter(l => l._id !== lectureId) }
        : s
      ));
      toast.success("Lecture deleted");
    } catch { toast.error("Delete failed"); }
  };

  if (loading) return <div className={styles.loading}><div className={styles.pulse} /></div>;

  return (
    <div className={`container ${styles.page} page-enter`}>
      <Link to="/admin" className={styles.back}><ArrowLeft size={16} /> Back to Admin</Link>

      <div className={styles.header}>
        <div>
          <h1>{course?.title}</h1>
          <p>{course?.description || "No description"}</p>
        </div>
        <button className="btn btn-primary" onClick={() => { setSectionModal(true); setSectionEdit(null); setSectionForm({ title: "", order: "" }); }}>
          <Plus size={16} /> Add Section
        </button>
      </div>

      {sections.length === 0 ? (
        <div className="empty-state">
          <p>No sections yet. Add your first section to get started.</p>
        </div>
      ) : (
        <div className={styles.sectionList}>
          {sections.map((section, idx) => (
            <div key={section._id} className={styles.section}>
              <div className={styles.sectionHeader}>
                <button className={styles.toggleBtn} onClick={() => setOpenSection(openSection === section._id ? null : section._id)}>
                  {openSection === section._id ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                </button>
                <div className={styles.sectionInfo}>
                  <span className={styles.sectionNum}>{idx + 1}</span>
                  <span className={styles.sectionTitle}>{section.title}</span>
                  <span className={styles.lectureCount}>{section.lectures?.length || 0} lectures</span>
                </div>
                <div className={styles.sectionActions}>
                  <button className="btn btn-outline btn-sm" onClick={() => {
                    setSectionEdit(section._id);
                    setSectionForm({ title: section.title, order: section.order });
                    setSectionModal(true);
                  }}><Edit2 size={13} /></button>
                  <button className="btn btn-danger btn-sm" onClick={() => handleDeleteSection(section._id)}>
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>

              {openSection === section._id && (
                <div className={styles.lectureArea}>
                  {section.lectures?.map(lecture => (
                    <div key={lecture._id} className={styles.lectureRow}>
                      <span className={styles.lectureName}>{lecture.title}</span>
                      <div className={styles.lectureActions}>
                        <button className="btn btn-outline btn-sm" onClick={() => {
                          setLectureEdit(lecture._id);
                          setLectureForm({ title: lecture.title, description: lecture.description || "" });
                          setLectureModal(section._id);
                        }}><Edit2 size={13} /></button>
                        <button className="btn btn-danger btn-sm" onClick={() => handleDeleteLecture(section._id, lecture._id)}>
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </div>
                  ))}
                  <button className={styles.addLectureBtn} onClick={() => {
                    setLectureModal(section._id);
                    setLectureEdit(null);
                    setLectureForm({ title: "", description: "" });
                    setVideoFile(null);
                    setPdfFile(null);
                  }}>
                    <Plus size={14} /> Add Lecture
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Section Modal */}
      {sectionModal && (
        <div className={styles.overlay} onClick={() => setSectionModal(false)}>
          <div className={styles.modal} onClick={e => e.stopPropagation()}>
            <div className={styles.modalHeader}>
              <h3>{sectionEdit ? "Edit Section" : "Add Section"}</h3>
              <button className={styles.closeBtn} onClick={() => setSectionModal(false)}><X size={18} /></button>
            </div>
            <form onSubmit={handleSectionSubmit} className={styles.modalForm}>
              <div className="form-group">
                <label className="form-label">Title *</label>
                <input className="form-input" value={sectionForm.title} onChange={e => setSectionForm({ ...sectionForm, title: e.target.value })} placeholder="e.g. Introduction" required />
              </div>
              <div className="form-group">
                <label className="form-label">Order</label>
                <input type="number" className="form-input" value={sectionForm.order} onChange={e => setSectionForm({ ...sectionForm, order: e.target.value })} placeholder="1" min="1" />
              </div>
              <div className={styles.modalFooter}>
                <button type="button" className="btn btn-outline" onClick={() => setSectionModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary" disabled={submitting}>
                  {submitting ? <span className="spinner" /> : <><Check size={15} />{sectionEdit ? "Update" : "Add"}</>}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Lecture Modal */}
      {lectureModal && (
        <div className={styles.overlay} onClick={() => setLectureModal(null)}>
          <div className={styles.modal} onClick={e => e.stopPropagation()}>
            <div className={styles.modalHeader}>
              <h3>{lectureEdit ? "Edit Lecture" : "Add Lecture"}</h3>
              <button className={styles.closeBtn} onClick={() => setLectureModal(null)}><X size={18} /></button>
            </div>
            <form onSubmit={handleLectureSubmit} className={styles.modalForm}>
              <div className="form-group">
                <label className="form-label">Title *</label>
                <input className="form-input" value={lectureForm.title} onChange={e => setLectureForm({ ...lectureForm, title: e.target.value })} placeholder="Lecture title" required />
              </div>
              <div className="form-group">
                <label className="form-label">Description</label>
                <textarea className="form-input" rows={2} value={lectureForm.description} onChange={e => setLectureForm({ ...lectureForm, description: e.target.value })} placeholder="What's covered?" style={{ resize: "vertical" }} />
              </div>
              {!lectureEdit && (
                <>
                  <div className="form-group">
                    <label className="form-label">Video *</label>
                    <div className={styles.fileUpload}>
                      <Upload size={16} />
                      <span>{videoFile ? videoFile.name : "Click to upload video"}</span>
                      <input type="file" accept="video/*" onChange={e => setVideoFile(e.target.files[0])} required />
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label">PDF Notes (optional)</label>
                    <div className={styles.fileUpload}>
                      <Upload size={16} />
                      <span>{pdfFile ? pdfFile.name : "Click to upload PDF"}</span>
                      <input type="file" accept=".pdf" onChange={e => setPdfFile(e.target.files[0])} />
                    </div>
                  </div>
                </>
              )}
              <div className={styles.modalFooter}>
                <button type="button" className="btn btn-outline" onClick={() => setLectureModal(null)}>Cancel</button>
                <button type="submit" className="btn btn-primary" disabled={submitting}>
                  {submitting ? <span className="spinner" /> : <><Check size={15} />{lectureEdit ? "Update" : "Add"}</>}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
