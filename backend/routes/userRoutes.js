const express = require('express');
const router = express.Router();
const { getUsers, getUser, updateProfile } = require('../controllers/userController');
const { protect, teacherOnly } = require('../middleware/auth');

router.get('/', protect, teacherOnly, getUsers);
router.get('/:id', protect, getUser);
router.put('/profile', protect, updateProfile);

module.exports = router;
