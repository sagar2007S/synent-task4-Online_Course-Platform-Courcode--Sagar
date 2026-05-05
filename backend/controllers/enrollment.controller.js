import { Enrollment } from "../models/enrollment.model.js";
import ApiError from "../utilities/ApiError.js";
import ApiResponse from "../utilities/ApiResponse.js";
import asyncHandler from "../utilities/asyncHandler.js";



const courseEnrollment= asyncHandler(async(req, res) =>{
  const {courseId} = req.params;
  const userId = req.user._id;

  if(!courseId ){
  throw new ApiError(401, "Course Id is Required")
  }

   const existingEnrollment = await Enrollment.findOne(
    {user:userId,
     course:courseId
    }
   )

   if(existingEnrollment){
    throw new ApiError(409, "User Already enrolled in the course")
   }
  

  const enrollment = await Enrollment.create({
    userId,
    courseId,
    paymentStatus:"pending"
  })

  if(!enrollment){
      throw new ApiError(400, "Error Occurred while creating the enrollment")
  }

  return res.status(201).json( new ApiResponse(201, enrollment, "Enrollement Completed"))
})


export {courseEnrollment}