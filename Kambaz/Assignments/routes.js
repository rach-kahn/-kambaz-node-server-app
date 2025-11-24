import AssignmentsDao from "../Assignments/dao.js";
export default function AssignmentsRoutes(app) { //removed db
    const dao = AssignmentsDao(); //removed db
    const findAssignmentsForCourse = async (req, res) => {
        const { courseId } = req.params;
        const assignments = await dao.findAssignmentsForCourse(courseId);
        res.json(assignments);
    }

    const createAssignmentsForCourse = async (req, res) => {
        const { courseId } = req.params;
        const assignment = {
            ...req.body,
            course: courseId,
        };
        const newAssignment = await dao.createAssignment(assignment);
        res.json(newAssignment);
    }
    const deleteAssignment = async (req, res) => {
        const { assignmentId } = req.params;
        const status = await dao.deleteAssignment(assignmentId);
        res.send(status);
    }
    const updateAssignment = async (req, res) => {
        const { assignmentId } = req.params;
        const assignmentUpdates = req.body;
        const status = await dao.updateAssignment(assignmentId, assignmentUpdates);
        res.send(status);
    }


    app.put("/api/assignments/:assignmentId", updateAssignment);
    app.delete("/api/assignments/:assignmentId", deleteAssignment);

    app.post("/api/courses/:courseId/assignments", createAssignmentsForCourse);
    app.get("/api/courses/:courseId/assignments", findAssignmentsForCourse);
}

// import AssignmentsDao from "../Assignments/dao.js";
// export default function AssignmentsRoutes(app, db) {
//     const dao = AssignmentsDao(db);
//     const findAssignmentsForCourse = (req, res) => {
//         const { courseId } = req.params;
//         const assignments = dao.findAssignmentsForCourse(courseId);
//         res.json(assignments);
//     }

//     const createAssignmentsForCourse = (req, res) => {
//         const { courseId } = req.params;
//         const assignment = {
//             ...req.body,
//             course: courseId,
//         };
//         const newAssignment = dao.createAssignment(assignment);
//         res.send(newAssignment);
//     }
//     const deleteAssignment = (req, res) => {
//         const { assignmentId } = req.params;
//         const status = dao.deleteAssignment(assignmentId);
//         res.send(status);
//     }
//     const updateAssignment = async (req, res) => {
//         const { assignmentId } = req.params;
//         const assignmentUpdates = req.body;
//         const status = await dao.updateAssignment(assignmentId, assignmentUpdates);
//         res.send(status);
//     }


//     app.put("/api/assignments/:assignmentId", updateAssignment);
//     app.delete("/api/assignments/:assignmentId", deleteAssignment);

//     app.post("/api/courses/:courseId/assignments", createAssignmentsForCourse);
//     app.get("/api/courses/:courseId/assignments", findAssignmentsForCourse);
// }
