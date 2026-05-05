import { Enrollment } from "../models/enrollment.model.js";
import { Lecture } from "../models/lectures.model.js";
import { User } from "../models/user.model.js";
import ApiError from "../utilities/ApiError.js";
import asyncHandler from "../utilities/asyncHandler.js";
import jwt from "jsonwebtoken";

export const verifyJwt = asyncHandler(async (req, res, next) => {
  try {
    const token =
      req.cookies?.accessToken ||
      req.header("Authorization")?.replace("Bearer ", ""); // req.hearder for mobile devices
    // console.log(token)
    if (!token) {
      throw new ApiError(401, "Unauthorized Access from JWT");
    }
    const verifyToken = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
    if (!verifyToken) {
      throw new ApiError(402, "Unauthorized access token is invalid");
    }
    const user = await User.findById(verifyToken._id).select(
      "-password -refreshToken",
    );
    if (!user) {
      throw new ApiError(402, "Invalid Access Token");
    }
    //console.log(user)
    req.user = user;
    next();
  } catch (error) {
    throw new ApiError(
      401,
      error.message || "Error Occurred while Verifying JWT",
    );
  }
});

export const verifyRole = asyncHandler(async (req, res, next) => {
  try {
    const role = req.user.role;
    //console.log(role)
    if (role !== "admin") {
      throw new ApiError(
        403,
        "This is restricted acccess, Only Admin is authorized to access this route",
      );
    }

    next();
  } catch (error) {
    throw new ApiError(
      401,
      error.message || "Error Occurred while Verifying Role",
    );
  }
});


export const isEnrolled = asyncHandler(async (req, res, next) => {
  try {
    const userid = req.user._id;
    const { lectureId } = req.params;
    const lecture = await Lecture.findById(lectureId);
    if (!lecture) {
      throw new ApiError(404, "Lecture not found");
    }

    const enrollment = await Enrollment.findOne({
      user: userid,
      course: lecture.course,
      paymentStatus: "paid",
    });

    if (!enrollment) {
      throw new ApiError(403, "You are not enrolled in this course");
    }

    next();
  } catch (error) {
    throw new ApiError(
      401,
      error.message || "Error Occurred while verifying the enrolled status",
    );
  }
});



export const isEnrolledinCourse = asyncHandler(async(req, res, next) =>{
  try {
      const userId=req.user._id;
  const {courseId}=req.params;
  if(!userId){
    throw new ApiError(402, "User is not Valid")
  }

    const enrollment =await Enrollment.findOne({
        user:userId,
        course:courseId,
        paymentStatus: "paid"
    })

    if(!enrollment){
      throw new ApiError(403, "You are not enrolled in this course")
    }
    next();
    
  } catch (error) {
     throw new ApiError(
      401,
      error.message || "Error Occurred while verifying the enrolled status",
    );
  }

})