import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { getCourseContent, watchLecture, markLectureComplete } from "../services/api";
import { ChevronDown, ChevronUp, Play, CheckCircle, Lock, FileText, BookOpen } from "lucide-react";
import toast from "react-hot-toast";
import styles from "./Learn.module.css";

export default function Learn() {
  const { courseId } = useParams();
  const [sections, setSections] = useState([]);
  const [currentLecture, setCurrentLecture] = useState(null);
  const [lectureData, setLectureData] = useState(null);
  const [completedIds, setCompletedIds] = useState(new Set());
  const [openSection, setOpenSection] = useState(0);
  const [loading, setLoading] = useState(true);
  const [lectureLoading, setLectureLoading] = useState(false);

  useEffect(() => {
    getCourseContent(courseId)
      .then(({ data }) => {
        const secs = data.data?.course?.sections || [];
        setSections(secs);
        // Auto-select first lecture
        const firstLecture = secs[0]?.lectures?.[0];
        if (firstLecture) loadLecture(firstLecture._id);
      })
      .catch(() => toast.error("Failed to load course content"))
      .finally(() => setLoading(false));
  }, [courseId]);

  const loadLecture = async (lectureId) => {
    setLectureLoading(true);
    setCurrentLecture(lectureId);
    try {
      const { data } = await watchLecture(lectureId);
      setLectureData(data.data);
    } catch (err) {
      toast.error("Failed to load lecture");
    } finally {
      setLectureLoading(false);
    }
  };

  const handleMarkComplete = async () => {
    if (!currentLecture) return;
    try {
      await markLectureComplete(currentLecture);
      setCompletedIds(prev => new Set([...prev, currentLecture]));
      toast.success("Lecture marked as complete!");
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not mark complete");
    }
  };

  if (loading) return (
    <div className={styles.loadingPage}>
      <div className={styles.loadingPulse} />
      <p>Loading...</p>
    </div>
  );

  return (
    <div className={styles.layout}>
      {/* Sidebar */}
      <aside className={styles.sidebar}>
        <div className={styles.sidebarHeader}>
          <BookOpen size={16} />
          <span>Course Content</span>
        </div>
        <div className={styles.sectionList}>
          {sections.map((section, idx) => (
            <div key={section._id} className={styles.section}>
              <button
                className={styles.sectionBtn}
                onClick={() => setOpenSection(openSection === idx ? -1 : idx)}
              >
                <span className={styles.sectionTitle}>{section.title}</span>
                {openSection === idx ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
              </button>
              {openSection === idx && (
                <div className={styles.lectureList}>
                  {section.lectures?.map(lecture => {
                    const isActive = currentLecture === lecture._id;
                    const isDone = completedIds.has(lecture._id);
                    return (
                      <button
                        key={lecture._id}
                        className={`${styles.lectureBtn} ${isActive ? styles.active : ""}`}
                        onClick={() => loadLecture(lecture._id)}
                      >
                        <div className={styles.lectureIcon}>
                          {isDone
                            ? <CheckCircle size={14} className={styles.doneIcon} />
                            : <Play size={14} className={isActive ? styles.activeIcon : styles.defaultIcon} />
                          }
                        </div>
                        <span className={styles.lectureName}>{lecture.title}</span>
                        {lecture.duration && (
                          <span className={styles.lectureDur}>{Math.round(lecture.duration / 60)}m</span>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          ))}
        </div>
      </aside>

      {/* Main content */}
      <main className={styles.main}>
        {lectureLoading ? (
          <div className={styles.videoPlaceholder}>
            <div className={styles.loadingPulse} />
          </div>
        ) : lectureData ? (
          <>
            <div className={styles.videoWrap}>
              {lectureData.videoUrl ? (
                <video
                  key={lectureData.videoUrl}
                  className={styles.video}
                  controls
                  src={lectureData.videoUrl}
                />
              ) : (
                <div className={styles.videoPlaceholder}>
                  <Lock size={40} />
                  <p>Video not available</p>
                </div>
              )}
            </div>

            <div className={styles.lectureInfo}>
              <div className={styles.lectureHeader}>
                <h2>{lectureData.title}</h2>
                <button
                  className={`btn ${completedIds.has(currentLecture) ? "btn-outline" : "btn-primary"} btn-sm`}
                  onClick={handleMarkComplete}
                  disabled={completedIds.has(currentLecture)}
                >
                  <CheckCircle size={15} />
                  {completedIds.has(currentLecture) ? "Completed" : "Mark Complete"}
                </button>
              </div>

              {lectureData.description && (
                <p className={styles.lectureDesc}>{lectureData.description}</p>
              )}

              {lectureData.pdfNotes && (
                <a
                  href={lectureData.pdfNotes}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline btn-sm"
                  style={{ alignSelf: "flex-start" }}
                >
                  <FileText size={15} /> Download Notes
                </a>
              )}
            </div>
          </>
        ) : (
          <div className={styles.videoPlaceholder}>
            <Play size={48} />
            <p>Select a lecture to start learning</p>
          </div>
        )}
      </main>
    </div>
  );
}
