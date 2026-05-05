import asyncHandler from "../utilities/asyncHandler.js";
import { Course } from "../models/course.model.js";
import { razorpay } from "../services/razorpay.service.js";
import ApiError from "../utilities/ApiError.js";
import ApiResponse from "../utilities/ApiResponse.js";
import { Payment } from "../models/payment.model.js";
import crypto from "crypto"
import { Enrollment } from "../models/enrollment.model.js";


const   createOrder = asyncHandler(async(req , res)=>{
   const { courseId } = req.params;
   const userId=req.user._id
   const course=await Course.findOne({
    _id:courseId
   })
   console.log(course.price)

    const options = {
    amount: course.price * 100,
    currency: "INR",
    receipt: `receipt_${Date.now()}`
  };
  const razorder=   await razorpay.orders.create(options)
//console.log(razorder)

if(!razorder){
throw new ApiError(400, "Razorpay Order Failed to Execute ")
}

const payment = await Payment.create(
    {
     courseId,
     userId,
     amount:course.price,
     razorpayOrderId:razorder.id,
     status:"pending"
    }
)

//console.log(`payemnt created ${payment}`)

if(!payment){
    throw new ApiError(500, "Payement Failed")
}

return res.status(201).json(
    new ApiResponse(201, {razorder, payment},"Order Created" )
)

})


const verifyPayment = asyncHandler( async( req , res ) =>{
    const userId=req.user._id;
      const {
    razorpay_order_id,
    razorpay_payment_id,
    razorpay_signature,
    courseId
     } = req.body;
      console.log("Context has been switched to verify payment ")
     console.log(razorpay_order_id,razorpay_payment_id, razorpay_signature, courseId )
 
   const generateSignature = crypto.createHmac(
     "sha256",
     process.env.RAZORPAY_TEST_API_SECRET
   ).update(
      razorpay_order_id + "|" + razorpay_payment_id
    ).digest("hex")

    if(generateSignature !== razorpay_signature){
        throw new ApiError(400, "Payment Verification Failed")
    }


  await Payment.findOneAndUpdate(
    {razorpayOrderId:razorpay_order_id},
    { 
        razorpayPaymentId: razorpay_payment_id,
      razorpaySignature: razorpay_signature,
      status: "fullfiled",
      paidAt: Date.now()
    }
  )

  await Enrollment.findOneAndUpdate(
    {userId,  courseId},
   
    { paymentStatus:"paid",
        enrolledAt:Date.now()
    }
  );


  return res.status(200).json(new ApiResponse(200 , {}, "Payment Verified"))

})


export { createOrder, verifyPayment }; 