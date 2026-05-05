import { Router } from "express";
import { registerUser, loginUser, forgotPassword, resetPassword, logout, refreshAccessToken } from "../controllers/user.controller.js";
import { verifyJwt } from "../middlewares/auth.middleware.js";



const router = Router();

router.route('/registeruser').post(registerUser);
router.route('/loginuser').post(loginUser);
router.route('/forgotpassword').post(forgotPassword)
router.route('/reset-password/:token').post(resetPassword);
//protected route
router.route('/logout').post(verifyJwt, logout);
router.route('/refresh-access-token').post(refreshAccessToken)





export default router;