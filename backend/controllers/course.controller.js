import asyncHandler from "../utilities/asyncHandler.js";
import { Course } from "../models/course.model.js";
import ApiError from "../utilities/ApiError.js";
import ApiResponse from "../utilities/ApiResponse.js";
import { Lecture } from "../models/lectures.model.js";
import { Section } from "../models/section.model.js";
import { Completeion } from "../models/completeion.model.js";

const getCourse = asyncHandler(async (req, res) => {
  const { courseId } = req.params;

  if (!courseId) {
    throw new ApiError(
      401,
      "Cousre Id either not valid or no course id present ",
    );
  }
  const course = await Course.findById(courseId)  
  .populate({
    path: "sections",
    populate: {
      path: "lectures"
    }
  });


  console.log(course)

  if (!course) {
    throw new ApiError(404, "course does not found");
  }
  return res
    .status(200)
    .json(new ApiResponse(200, course, "Course fetched successfully"));
});

const addCourse = asyncHandler(async (req, res) => {
  const { title, description, price } = req.body;
  if (!title || !price) {
    throw new ApiError(404, "Please fill the required fields");
  }

  const existedTitle = await Course.findOne({ title });
  if (existedTitle) {
    throw new ApiError(409, "Course is already existing");
  }

  const newCourse = await Course.create({
    title,
    description,
    price,
  });

  if (!newCourse) {
    throw new ApiError(401, "Error Occurred while creating the course");
  }

  res
    .status(201)
    .json(new ApiResponse(201, newCourse, "New Course added to the Library"));
  // console.log(req.user)
});

const updateCourse = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { price, title, description } = req.body;
  const course = await Course.findById(id);
  if (!course) {
    throw new ApiError(404, "Course is not Available");
  }

  if (title) {
    course.title = title;
  }
  if (description) {
    course.description = description;
  }
  if (price) {
    course.price = price;
  }
  await course.save();

  res
    .status(200)
    .json(new ApiResponse(200, course, "Course Updated Successfully"));
});

const deleteCourse = asyncHandler(async (req, res) => {
  const { id } = req.params;
  if (!id) {
    throw new ApiError(404, "Course is not available");
  }
  const deletedCourse = await Course.deleteOne({ _id: id });

  if (deletedCourse.deletedCount === 0) {
    throw new ApiError(404, "Course is not available");
  }
  res.status(200).json(new ApiResponse(200, {}, "Course Deeleted"));
});




const getContent = asyncHandler(async (req, res) => {
  const userId = req.user._id;
  const { courseId } = req.params;

  if (!courseId) {
    throw new ApiError(404, "Course Id is not Available");
  }

  const sections = await Section.find({ course: courseId }).sort({ order: 1 });

  //population of data
  const sectionWithLectures = await Promise.all(
    sections.map(async (section) => {
      const lectures = await Lecture.find({
        section: section._id,
      })
        .select("title duration isPreviewFree order")
        .sort({ order: 1 });

      return {
        ...section.toObject(),
        lectures,
      };
    }),
  );

  return res.status(200).json(
    new ApiResponse(
      200,
      {
        course: {
          ...course.toObject(),
          sections: sectionsWithLectures,
        },
      },
      "Course Content fetched Successfully",
    ),
  );
});




const trackCourseProgress = asyncHandler(async(req, res) =>{

const {courseId} =req.params
const userId=req.user._id
const totalLectures = Lecture.countDocuments({
  course:courseId,
})
const progerss = Completeion.findOne({
  user:userId,
  course:courseId
})
 
const completedLecture = progerss?.completedLectures || []


  const progressPercentage =
    totalLectures === 0
      ? 0
      : (completedLectures.length / totalLectures) * 100;

 return res.status(200).json(
    new ApiResponse(
      200,
      {
        totalLectures,
        completedLectures,
        completedCount: completedLectures.length,
        progressPercentage
      },
      "Course progress fetched successfully"
    )
  );

})



const getAllCourses = asyncHandler(async(req, res)=>{
    const courses = await Course.find();
    if(!courses || courses.length === 0 ){
      throw new ApiError(404, "No Courses Found")
    }

    return res.status(200).json(new ApiResponse(200, courses, "Course Fetched Successfully"))
})

export { addCourse, updateCourse, deleteCourse, getCourse, getContent, trackCourseProgress, getAllCourses };
