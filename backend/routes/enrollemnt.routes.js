import { Router } from "express";
import { verifyJwt } from "../middlewares/auth.middleware.js";
import { courseEnrollment } from "../controllers/enrollment.controller.js";



const router = Router();
router.route('/course-enrollemnt/:courseId').post(verifyJwt, courseEnrollment)


export default router;