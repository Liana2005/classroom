const Enrollment = require('../models/Enrollment');

async function create(data) {
    return await Enrollment.create(data);
}

async function getAll() {
    return await Enrollment.find()
        .populate('student')
        .populate('course');
}

module.exports = {
    create,
    getAll
};