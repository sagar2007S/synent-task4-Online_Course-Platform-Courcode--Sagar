import { Router } from "express";
import { addLecture, deleteLecture, markLectureComplete, updateLecture, watchLectures } from "../controllers/lecture.controller.js";
import { isEnrolled, verifyJwt, verifyRole } from "../middlewares/auth.middleware.js";
import { upload } from "../middlewares/multer.middleware.js";


const router = Router();

//protected routes for user 





// protected routes for admin
router.route('/add-lecture/:sectionId').post(verifyJwt, verifyRole, upload.fields([
     { name: "video", maxCount: 1 },
    { name: "pdfNotes", maxCount: 1 }
]), addLecture);

router.route('/update-lecture/:lectureId').patch(verifyJwt, verifyRole, updateLecture);
router.route('/delete-lecture/:lectureId').delete(verifyJwt, verifyRole, deleteLecture)



export default router;