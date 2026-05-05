import mongoose from "mongoose";

const completeionSchema = new mongoose.Schema({
   user: {
    type:mongoose.Schema.Types.ObjectId,
    ref:"User"
   },
    course:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Course"
    },
    completedLectures: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Lecture"
      }
    ]

}, {timestamps:true});
completeionSchema.index({ user: 1, course: 1 }, { unique: true });
export const Completeion = mongoose.model("Completeion", completeionSchema)