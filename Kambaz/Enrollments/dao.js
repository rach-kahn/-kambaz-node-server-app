// import model from "./model.js";
// export default function EnrollmentsDao(db) {
//  async function findCoursesForUser(userId) {
//    const enrollments = await model.find({ user: userId }).populate("course");
//    return enrollments.map((enrollment) => enrollment.course);
//  }
//  async function findUsersForCourse(courseId) {
//    const enrollments = await model.find({ course: courseId }).populate("user");
//    return enrollments.map((enrollment) => enrollment.user);
//  }


//  function enrollUserInCourse(userId, courseId) {
//    return model.create({
//      user: userId,
//      course: courseId,
//      _id: `${userId}-${courseId}`,
//    });
  
//  }
//  function unenrollUserFromCourse(user, course) {
//    return model.deleteOne({ user, course });
//  }


//  return {
//    findCoursesForUser,
//    findUsersForCourse,
//    enrollUserInCourse,
//    unenrollUserFromCourse,
//  };
// }

import { v4 as uuidv4 } from "uuid";
export default function EnrollmentsDao(db) {
  function enrollUserInCourse(userId, courseId) {
    const { enrollments } = db;
    enrollments.push({ _id: uuidv4(), user: userId, course: courseId });
  }

  function unenrollUserFromCourse(userId, courseId) {
    db.enrollments = db.enrollments.filter(
      (e) => !(e.user === userId && e.course === courseId)
    );
  }

   function findCoursesForUser(userId) {
    return db.enrollments.filter((e) => e.user === userId);
  }

   function findUsersForCourse(courseId) {
    return db.enrollments.filter((e) => e.course === courseId);
  }

  function isUserEnrolled(userId, courseId) {
    return db.enrollments.some(
      (e) => e.user === userId && e.course === courseId
    );
  }



  //other CRUDS (unenroll user, given a user give me all the courses they are enrolled in, 
  // given a course give me all the users enrolled in it )
  return { enrollUserInCourse, unenrollUserFromCourse, findCoursesForUser, findUsersForCourse, isUserEnrolled };
}

