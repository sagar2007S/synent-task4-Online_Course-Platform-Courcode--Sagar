import { Completeion } from "../models/completeion.model.js";
import { Lecture } from "../models/lectures.model.js";
import ApiResponse from "../utilities/ApiResponse.js";
import asyncHandler from "../utilities/asyncHandler.js";



const getMyCourses = asyncHandler(async(req , res) =>{
   const userId = req.user._id
   const userProgressDoc =await Completeion.find({
    user:userId
   }).populate("course", "title description");


  const result = await Promise.all(
    progressDocs.map(async (doc) => {
      const totalLectures = await Lecture.countDocuments({
        course: doc.course._id
      });
 const completedCount = doc.completedLectures.length;

      const progress =
        totalLectures === 0
          ? 0
          : (completedCount / totalLectures) * 100;

            return {
        course: doc.course,
        progress,
        completedLectures: completedCount,
        totalLectures
      };
    })

  );
   return res.status(200).json( new ApiResponse(200, {
    result,
   }, "Courses and Progress fetched successfully"))
})




export{getMyCourses}