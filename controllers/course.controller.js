const Course = require('../models/course.model');
const asyncWrapper = require('../middleware/asyncWrapper');

// 1. Get all courses (Default for guests - without courseLink)
const getAllCourses = asyncWrapper(async (req, res, next) => {
    const courses = await Course.find({}).select('-courseLink');
    res.status(200).json({
        status: "success",
        results: courses.length,
        data: { courses }
    });
});

// 1.1 Logged-in (USER/ADMIN): get all courses including courseLink
// Guest users should NOT see courseLink (they call getAllCourses instead).
const getAllCoursesLoggedIn = asyncWrapper(async (req, res, next) => {
    const courses = await Course.find({});
    res.status(200).json({
        status: "success",
        results: courses.length,
        data: { courses }
    });
});

// 2. Create a new course (Admin only)
const createCourse = asyncWrapper(async (req, res, next) => {
    const { title, description, courseLink } = req.body;

    const newCourse = await Course.create({
        title,
        description,
        courseLink
    });

    res.status(201).json({
        status: "success",
        data: { course: newCourse }
    });
});

// 3. Edit a course (Admin only)
const editCourse = asyncWrapper(async (req, res, next) => {
    const { id } = req.params;
    const { title, description, courseLink } = req.body;

    if (!title || !description || !courseLink) {
        return res.status(400).json({
            status: "fail",
            message: "title, description, and courseLink are required"
        });
    }

    const updatedCourse = await Course.findByIdAndUpdate(
        id,
        { title, description, courseLink },
        { new: true, runValidators: true }
    );


    if (!updatedCourse) {
        return res.status(404).json({
            status: "fail",
            message: "No course found with this ID"
        });
    }

    res.status(200).json({
        status: "success",
        data: { course: updatedCourse }
    });
});

// 4. Delete a course (Admin only)
const deleteCourse = asyncWrapper(async (req, res, next) => {
    const { id } = req.params;

    const course = await Course.findByIdAndDelete(id);

    if (!course) {
        return res.status(404).json({
            status: "fail",
            message: "No course found with this ID"
        });
    }

    res.status(200).json({
        status: "success",
        message: "Course deleted successfully"
    });
});

module.exports = {
    getAllCourses,
    getAllCoursesLoggedIn,
    createCourse,
    editCourse,
    deleteCourse
};
