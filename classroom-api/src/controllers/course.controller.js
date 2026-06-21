const courseService = require('../services/course.service');

async function course(req, res) {
    const courses = await courseService.getAll();

    res.status(200).json({
        success: true,
        data: courses
    });
}

async function getOne(req, res) {
    const { id } = req.params;

    const course = await courseService.getById(id);

    if (!course) {
        return res.status(404).json({
            success: false,
            message: 'Course not found'
        });
    }

    res.status(200).json({
        success: true,
        data: course
    });
}

async function deleteOne(req, res) {
    const { id } = req.params;

    const course = await courseService.deleteCourse(id);

    if (!course) {
        return res.status(404).json({
            success: false,
            message: 'Course not found'
        });
    }

    res.status(200).json({
        success: true,
        message: 'Course deleted successfully',
        data: course
    });
}

async function addCourse(req, res) {
    const {
        name,
        description,
        title,
        teacher,
        capacity,
        active
    } = req.body;

    const course = await courseService.addCourse({
        name,
        description,
        title,
        teacher,
        capacity,
        active
    });

    res.status(201).json({
        success: true,
        message: 'Course created successfully',
        data: course
    });
}

module.exports = {
    course,
    getOne,
    deleteOne,
    addCourse
};