import { Router } from "express";
import { verifyJwt, verifyRole } from "../middlewares/auth.middleware.js";
import { addSection , deleteSection, upadteSection } from "../controllers/section.controller.js";


const router=Router();

router.route('/add-section/:courseId').post(verifyJwt, verifyRole, addSection);
router.route('/update-section/:sectionId').patch(verifyJwt, verifyRole, upadteSection);
router.route('/delete-section/:sectionId').delete(verifyJwt, verifyRole, deleteSection);

export default router;