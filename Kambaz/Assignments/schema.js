import mongoose from "mongoose";
const assignmentSchema = new mongoose.Schema(
  {
    _id: String,
    title: String,
    description: String,
    due: String,
    available: String, 
    completed: Boolean, 
    points: Number, 
    course: String,
  },
  {collection: "assignments"}
);
export default assignmentSchema;