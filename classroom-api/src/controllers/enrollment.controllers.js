const enrollmentService = require('../services/enrollment.service');

async function create(req, res) {
    const { student, course } = req.body;

    const enrollment = await enrollmentService.create({
        student,
        course
    });

    res.status(201).json({
        success: true,
        message: 'Enrollment created successfully',
        data: enrollment
    });
}

async function getAll(req, res) {
    const enrollments = await enrollmentService.getAll();

    res.status(200).json({
        success: true,
        data: enrollments
    });
}

async function getOne(req, res) {
    const { id } = req.params;

    const enrollment = await enrollmentService.getById(id);

    if (!enrollment) {
        return res.status(404).json({
            success: false,
            message: 'Enrollment not found'
        });
    }

    res.status(200).json({
        success: true,
        data: enrollment
    });
}

async function deleteOne(req, res) {
    const { id } = req.params;

    const enrollment = await enrollmentService.deleteEnrollment(id);

    if (!enrollment) {
        return res.status(404).json({
            success: false,
            message: 'Enrollment not found'
        });
    }

    res.status(200).json({
        success: true,
        message: 'Enrollment deleted successfully'
    });
}

module.exports = {
    create,
    getAll,
    getOne,
    deleteOne
};