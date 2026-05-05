import {Router} from "express";
import { createOrder, verifyPayment } from "../controllers/payment.controller.js";
import { verifyJwt } from "../middlewares/auth.middleware.js";


const router = Router();


router.route('/create-order/:courseId').post(verifyJwt,createOrder)
router.route('/verify-payment').post(verifyJwt, verifyPayment )
export default router