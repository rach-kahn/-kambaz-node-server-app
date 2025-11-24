import mongoose from "mongoose";
import schema from "./schema.js";
const model = mongoose.model("CourseModel", schema); //video uses const courseModel instd of model
export default model; //video uses const courseModel instd of model