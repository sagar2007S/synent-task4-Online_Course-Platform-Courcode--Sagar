import { Router } from "express";
import { isEnrolled, isEnrolledinCourse, verifyJwt } from "../middlewares/auth.middleware.js";
import { getMyCourses } from "../controllers/learning.controller.js";
import { getContent, trackCourseProgress } from "../controllers/course.controller.js";
import { markLectureComplete, watchLectures } from "../controllers/lecture.controller.js";
  
const router=Router();


router.route('/my-courses').get(verifyJwt, isEnrolledinCourse , getMyCourses)
router.route("/course-content/:courseId").get(verifyJwt, isEnrolledinCourse, getContent)
router.route("/course-progress/courseId").get(verifyJwt, isEnrolledinCourse, trackCourseProgress)
router.route('/watch-lecture/:lectureId').get(verifyJwt, isEnrolled, watchLectures )
router.route('/mark-complete/:lectureId').post(verifyJwt, isEnrolled, markLectureComplete)

export default router;