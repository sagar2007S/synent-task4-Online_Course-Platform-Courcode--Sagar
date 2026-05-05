import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getCourse, getCourseContent, createOrder, verifyPayment, enrollInCourse } from "../services/api";
import { useAuth } from "../context/AuthContext";
import { BookOpen, IndianRupee, ChevronDown, ChevronUp, Play, Lock, FileText, Clock } from "lucide-react";
import toast from "react-hot-toast";
import styles from "./CourseDetail.module.css";

export default function CourseDetail() {
  const { courseId } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);
  const [sections, setSections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [payLoading, setPayLoading] = useState(false);
  const [openSection, setOpenSection] = useState(0);

  useEffect(() => {
    Promise.all([
      getCourse(courseId),
      getCourseContent(courseId).catch(() => ({ data: { data: { course: { sections: [] } } } }))
    ]).then(([courseRes, contentRes]) => {
      setCourse(courseRes.data.data);
      setSections(contentRes.data.data?.course?.sections || []);
    }).catch(() => toast.error("Failed to load course"))
      .finally(() => setLoading(false));
  }, [courseId]);

  const handleEnroll = async () => {
    if (!user) { navigate("/login"); return; }
    setPayLoading(true);
    try {
      const { data } = await createOrder(courseId);
      const { razorder } = data.data;

      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: razorder.amount,
        currency: razorder.currency,
        name: "Courcode",
        description: course.title,
        order_id: razorder.id,
        handler: async (response) => {
          try {
            await verifyPayment({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              courseId,
            });
            toast.success("Payment successful! Enrollment confirmed.");
            navigate("/my-learning");
          } catch {
            toast.error("Payment verification failed. Contact support.");
          }
        },
        theme: { color: "#00BCD4" },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      toast.error(err.response?.data?.message || "Payment initiation failed");
    } finally {
      setPayLoading(false);
    }
  };

  if (loading) return (
    <div className={styles.loadingPage}>
      <div className={styles.loadingPulse} />
    </div>
  );

  if (!course) return (
    <div className="container" style={{ padding: "80px 24px" }}>
      <div className="empty-state"><BookOpen size={52} /><h3>Course not found</h3></div>
    </div>
  );

  const totalLectures = sections.reduce((sum, s) => sum + (s.lectures?.length || 0), 0);

  return (
    <div className={`${styles.page} page-enter`}>
      {/* Hero */}
      <div className={styles.hero}>
        <div className="container">
          <div className={styles.heroContent}>
            <div className={styles.heroLeft}>
              <span className="section-tag"><BookOpen size={13} /> Course Details</span>
              <h1 className={styles.courseTitle}>{course.title}</h1>
              {course.description && (
                <p className={styles.courseDesc}>{course.description}</p>
              )}
              <div className={styles.metaRow}>
                <div className={styles.metaItem}>
                  <BookOpen size={15} />
                  <span>{sections.length} sections</span>
                </div>
                <div className={styles.metaItem}>
                  <Play size={15} />
                  <span>{totalLectures} lectures</span>
                </div>
              </div>
            </div>

            {/* Price card */}
            <div className={styles.priceCard}>
              <div className={styles.priceDisplay}>
                <IndianRupee size={22} />
                <span>{Number(course.price).toLocaleString("en-IN")}</span>
              </div>
              <button
                className="btn btn-primary btn-lg"
                style={{ width: "100%", justifyContent: "center" }}
                onClick={handleEnroll}
                disabled={payLoading}
              >
                {payLoading ? <span className="spinner" /> : (
                  <><IndianRupee size={16} /> Enroll Now</>
                )}
              </button>
              <p className={styles.guarantee}>30-day money-back guarantee</p>
              <ul className={styles.perks}>
                <li><Play size={14} /> Full lifetime access</li>
                <li><FileText size={14} /> PDF notes & resources</li>
                <li><Clock size={14} /> Learn at your own pace</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Curriculum */}
      <div className="container">
        <div className={styles.curriculum}>
          <h2>Course Curriculum</h2>
          {sections.length === 0 ? (
            <div className="empty-state" style={{ padding: "40px 0" }}>
              <BookOpen size={40} />
              <p>Curriculum will be available soon.</p>
            </div>
          ) : (
            <div className={styles.sectionList}>
              {sections.map((section, idx) => (
                <div key={section._id} className={styles.section}>
                  <button
                    className={styles.sectionHeader}
                    onClick={() => setOpenSection(openSection === idx ? -1 : idx)}
                  >
                    <div className={styles.sectionTitle}>
                      <span className={styles.sectionNum}>{idx + 1}</span>
                      {section.title}
                    </div>
                    <div className={styles.sectionMeta}>
                      <span>{section.lectures?.length || 0} lectures</span>
                      {openSection === idx ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                    </div>
                  </button>

                  {openSection === idx && (
                    <div className={styles.lectureList}>
                      {section.lectures?.map((lecture, lIdx) => (
                        <div key={lecture._id} className={styles.lecture}>
                          <div className={styles.lectureLeft}>
                            {lecture.isPreviewFree
                              ? <Play size={14} className={styles.playIcon} />
                              : <Lock size={14} className={styles.lockIcon} />
                            }
                            <span>{lecture.title}</span>
                          </div>
                          {lecture.duration && (
                            <span className={styles.lectureDuration}>
                              {Math.round(lecture.duration / 60)}m
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
