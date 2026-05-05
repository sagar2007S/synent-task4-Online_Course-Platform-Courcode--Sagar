import { Router } from "express";
import { isEnrolled, isEnrolledinCourse, verifyJwt, verifyRole } from "../middlewares/auth.middleware.js";
import { addCourse, deleteCourse, getAllCourses, getCourse,  updateCourse  } from "../controllers/course.controller.js";



const router = Router();

router.route("/getAllCourses").get(getAllCourses)
//for users
router.route("/get-course/:courseId").get(verifyJwt , getCourse)

//for admin
router.route("/create-course").post(verifyJwt, verifyRole, addCourse)
router.route("/update-course/:id").patch(verifyJwt,verifyRole, updateCourse )
router.route("/delete-course/:id").delete(verifyJwt, verifyRole, deleteCourse)

export default router;