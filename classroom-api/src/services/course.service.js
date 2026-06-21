const Course = require('../models/Course');

async function getAll() {
    return await Course.find();
}

async function getById(id) {
    return await Course.findById(id);
}

async function deleteCourse(id) {
    return await Course.findByIdAndDelete(id);
}

async function addCourse({
    name,
    description,
    title,
    teacher,
    capacity,
    active
}) {
    const course = new Course({
        name,
        description,
        title,
        teacher,
        capacity,
        active
    });

    return await course.save();
}

module.exports = {
    getAll,
    getById,
    deleteCourse,
    addCourse
};