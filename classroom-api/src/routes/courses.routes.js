const router = require('express').Router();
const courseController = require('../controllers/course.controller');
const asyncHandler = require('../middleware/asyncHandler');
const auth = require('../middleware/auth');

router.get('/course', auth, asyncHandler(courseController.course));
router.get('/course/:id', auth, asyncHandler(courseController.getOne));
router.delete('/course/:id', auth, asyncHandler(courseController.deleteOne));
router.post('/course/add', auth, asyncHandler(courseController.addCourse));

module.exports = router;