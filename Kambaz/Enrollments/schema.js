import mongoose from "mongoose";
const enrollmentSchema = new mongoose.Schema(
 {
   _id: String, //video added the required and unique, used to be 
   course: { type: String, ref: "CourseModel" },      //_id: String, {type: String, required: true, unique: true}
   user:   { type: String, ref: "UserModel"   },
   grade: Number,
   letterGrade: String,
   enrollmentDate: Date,
   status: {
     type: String,
     enum: ["ENROLLED", "DROPPED", "COMPLETED"],
     default: "ENROLLED",
   },
 },
 { collection: "enrollments" }
);
export default enrollmentSchema;