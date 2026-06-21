
const router = require('express').Router();
const courseController = require('../controllers/enrollment.controller');
const asyncHandler = require('../middleware/asyncHandler');
const auth = require('../middleware/auth')



router.post('/enrollments', auth, asyncHandler(enrollmentController.create));
router.get('/enrollments', auth, asyncHandler(enrollmentController.getAll));
router.get('/enrollments/:id', auth, asyncHandler(enrollmentController.getOne));
router.delete('/enrollments/:id', auth, asyncHandler(enrollmentController.deleteOne));