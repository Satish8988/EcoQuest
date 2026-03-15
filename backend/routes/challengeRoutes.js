const express = require('express');
const router = express.Router();
const {
  getChallenges,
  getChallenge,
  createChallenge,
  submitChallenge,
  approveChallenge,
  getPendingSubmissions,
} = require('../controllers/challengeController');
const { protect, teacherOnly } = require('../middleware/auth');

router.get('/', protect, getChallenges);
router.get('/pending', protect, teacherOnly, getPendingSubmissions);
router.get('/:id', protect, getChallenge);
router.post('/', protect, teacherOnly, createChallenge);
router.post('/:id/submit', protect, submitChallenge);
router.put('/:id/approve', protect, teacherOnly, approveChallenge);

module.exports = router;
