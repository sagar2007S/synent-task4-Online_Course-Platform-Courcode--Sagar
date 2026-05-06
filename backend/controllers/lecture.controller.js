import { Completeion } from "../models/completeion.model.js";
import { Lecture } from "../models/lectures.model.js";
import { Section } from "../models/section.model.js";
import ApiError from "../utilities/ApiError.js";
import ApiResponse from "../utilities/ApiResponse.js";
import asyncHandler from "../utilities/asyncHandler.js";
import {
  cloudinaryFileUpload,
  cloudinaryVideoUpload,
} from "../utilities/Cloudinary.js";

const watchLectures = asyncHandler(async (req, res) => {
  const {lectureId}=req.params;
  if(!lectureId){
    throw new ApiError(400, "Lecture id is must")
  }
 const lecture= await Lecture.findById(lectureId)
 if(!lecture){
  throw new ApiError(404, "Error Occurred while accessing the lectures")
 }


 return res.status(200).json(new ApiResponse(200, {
   videoUrl: lecture.videoUrl,
        title: lecture.title,
        description: lecture.description,
        duration: lecture.duration,
        pdfNotes: lecture.pdfNotes
 }, "Lectures fectched successfully"))
});



const addLecture = asyncHandler(async (req, res) => {
  const { sectionId } = req.params;
  const { title, description } = req.body;
  if ([title, description].some((feild) => feild?.trim() === "")) {
    throw new ApiError(400, "All Fields are Required");
  }
  const videoLocalPath = req.files?.video?.[0]?.path;  // here it is saying undefined due to which api is crashing 
  const pdfPath = req.files?.pdfNotes?.[0]?.path; // and here it is coming C:\Users\iroon\OneDrive\Desktop\Online-Course-Platform\public\temp\SCORE CARD (10).pdf



  if (!videoLocalPath) {
    throw new ApiError(400, "Video is not Available");
  }

  const uploadedVideo = await cloudinaryVideoUpload(videoLocalPath);
  const fileUpload = pdfPath ? await cloudinaryFileUpload(pdfPath) : null;
   

  
  if (!uploadedVideo) {
    throw new ApiError(400, "Video upload failed");
  }

  const lecture = await Lecture.create({
    sectionId,
    title,
    description,
    duration: uploadedVideo.duration,
    videoUrl: uploadedVideo.secure_url,
    pdfNotes: fileUpload?.secure_url || "",
  });

  if (!lecture) {
    throw new ApiError(400, "Error Occured while creating the lecture");
  }
  const section= await Section.findById(sectionId);
  section.lectures.push(lecture._id)
  await section.save();
  return res
    .status(201)
    .json(new ApiResponse(201, { lecture }, "Lecture Created Successfully"));
});

const updateLecture = asyncHandler(async (req, res) => {
  const { lectureId } = req.params;
  const { title, description } = req.body;
  if (!lectureId) {
    throw new ApiError(400, "Lecture id is Must");
  }
  const lecture = await Lecture.findOne({
    _id: lectureId,
  });

  if (!lecture) {
    throw new ApiError(401, "Lecture id is not valid");
  }

  if (title) {
    lecture.title = title;
  }
  if (description) {
    lecture.description = description;
  }

  await lecture.save();

  return res
    .status(200)
    .json(new ApiResponse(200, {}, "Lecture Updated Successfully"));
});

const deleteLecture = asyncHandler(async (req, res) => {
  const { lectureId } = req.body;
  if (!lectureId) {
    throw new ApiError(400, "Lecture id either invaalid or not available");
  }

  const deletedLecture = await Lecture.findByIdAndDelete(lectureId);
  if (!deleteLecture) {
    throw new ApiError(500, "Lecture is not deleted, Internal server error");
  }

  return res
    .status(200)
    .json(new ApiError(200, deleteLecture, "Lecture deleted successfully"));
});


/**
 * {
  user,
  course,
  lecture,
  isCompleted,
  completedAt

  router.route('/mark-complete/:lectureId').post(verifyJwt, isEnrolled, markComplete)
}
 */

  const markLectureComplete = asyncHandler(async(req, res) =>{
    const userId=req.user._id
    const{lectureId}=req.params;
    if(!lectureId){
      throw new ApiError(400, "Lecture Id is Required")
    }

    const lecture = await Lecture.findById(lectureId);
    if(!lecture){
      throw new ApiError(404, "Lecture not Found")

       const courseId = lecture.course;
    }
  const progress = await Completeion.findOneAndUpdate(
    {
      user: userId,
      course: courseId
    },
    {
      $addToSet: { completedLectures: lectureId }
    },
    {
      upsert: true,
      new: true
    }
  );
 
   

    return res.status(200).json( new ApiResponse(200, progress, "Lecture Mark as Completed"))

  })

export { addLecture, updateLecture, deleteLecture, watchLectures, markLectureComplete };
