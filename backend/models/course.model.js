import mongoose from "mongoose";
import { StrictMode } from "react";

const courseSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "course title is must"],
      unique: true,
    },
    description: {
      type: String,
    },
    price: {
      type: Number,
      required: [true, "Please enter the Price"],
    },
    thumbnail: {
      type: String,
    },
    sections: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Section",
      },
    ],
  },
  { timestamps: true },
);

export const Course = mongoose.model("Course", courseSchema);
