import { Course } from "../models/course.model.js";
import { Lecture } from "../models/lectures.model.js";
import { Section } from "../models/section.model.js";
import ApiError from "../utilities/ApiError.js";
import ApiResponse from "../utilities/ApiResponse.js";
import asyncHandler from "../utilities/asyncHandler.js";

const addSection = asyncHandler(async (req, res) => {
  const { courseId } = req.params;
  const { title, order } = req.body;



  if (!title || order === undefined) {
    throw new ApiError(400, "Title and Order is Required");
  }

  const isCourseExists = await Course.findById(courseId);

  if(!isCourseExists){
    throw new ApiError(400, "Course Does not Exists ")
  }
  const section = await Section.create({
    courseId,
    title,
    order,
  });
  if (!section) {
    throw new ApiError(402, "Error Occurred while creating the section");
  }
  isCourseExists?.sections.push(section._id);
  await isCourseExists.save();

  return res
    .status(201)
    .json(new ApiResponse(201, section, "Section Created Successfully"));
});


const upadteSection = asyncHandler(async (req, res) => {
  const { sectionId } = req.params;
  const { title, order } = req.body;
  const section = await  Section.findById(sectionId);
  if(!section){
    throw new ApiError(400, "Section is not valid")
  }
   if(title){
    section.title=title
   }

   if(order){
    section.order=order
   }
    await section.save();

   return res.status(200).json(new ApiResponse(200, section, "Section Updated Sucessfully"))
})


const deleteSection = asyncHandler(async(req, res) => {
  const { sectionId } = req.params; 
  if(!sectionId){
    throw new ApiError(400, "Section id is not available ")
  }
  //////
  await Lecture.deleteMany({
    section:sectionId
  })
  ///
  const deletedSection=  await Section.findByIdAndDelete(sectionId);
  if(!deletedSection){
    throw new ApiError(400, "Failed to delete the section")
  }
  return res.status(200).json(new ApiResponse(200, {}, "Section deleted Successfully"))
})

export { addSection, upadteSection, deleteSection };
