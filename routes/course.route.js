const express = require('express');
const router = express.Router();
const courseController = require('../controllers/course.controller');
const verifyToken = require('../middleware/verifyToken');
const checkAdmin = require('../middleware/checkAdmin');

router.get('/', courseController.getAllCourses);

// Logged-in users (USER/ADMIN): get courses including courseLink
router.get('/admin', verifyToken, courseController.getAllCoursesLoggedIn);

router.post('/addCourse', verifyToken, checkAdmin, courseController.createCourse);

router.patch('/editCourse/:id', verifyToken, checkAdmin, courseController.editCourse);

router.delete('/deleteCourse/:id', verifyToken, checkAdmin, courseController.deleteCourse);

module.exports = router;
