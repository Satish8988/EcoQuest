const Challenge = require('../models/Challenge');
const User = require('../models/User');

// @desc    Get all challenges
// @route   GET /api/challenges
const getChallenges = async (req, res) => {
  try {
    const challenges = await Challenge.find({ isActive: true });
    res.json(challenges);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single challenge
// @route   GET /api/challenges/:id
const getChallenge = async (req, res) => {
  try {
    const challenge = await Challenge.findById(req.params.id);
    if (!challenge) {
      return res.status(404).json({ message: 'Challenge not found' });
    }
    res.json(challenge);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create challenge (teacher only)
// @route   POST /api/challenges
const createChallenge = async (req, res) => {
  try {
    const challenge = await Challenge.create({
      ...req.body,
      createdBy: req.user._id,
    });
    res.status(201).json(challenge);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Submit challenge proof
// @route   POST /api/challenges/:id/submit
const submitChallenge = async (req, res) => {
  try {
    const challenge = await Challenge.findById(req.params.id);
    if (!challenge) {
      return res.status(404).json({ message: 'Challenge not found' });
    }

    // Check if already submitted
    const alreadySubmitted = challenge.submissions.find(
      s => s.student.toString() === req.user._id.toString()
    );
    if (alreadySubmitted) {
      return res.status(400).json({ message: 'Already submitted!' });
    }

    // Add submission
    challenge.submissions.push({
      student: req.user._id,
      proof: req.body.proof,
      status: 'pending',
    });
    await challenge.save();

    res.json({ message: 'Challenge submitted for review!' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Approve challenge submission
// @route   PUT /api/challenges/:id/approve
const approveChallenge = async (req, res) => {
  try {
    const { submissionId } = req.body;
    const challenge = await Challenge.findById(req.params.id);

    if (!challenge) {
      return res.status(404).json({ message: 'Challenge not found' });
    }

    // Find submission
    const submission = challenge.submissions.id(submissionId);
    if (!submission) {
      return res.status(404).json({ message: 'Submission not found' });
    }

    // Approve submission
    submission.status = 'approved';
    submission.reviewedAt = Date.now();
    await challenge.save();

    // Award points to student
    await User.findByIdAndUpdate(submission.student, {
      $inc: { points: challenge.points },
      $push: {
        completedChallenges: {
          challenge: challenge._id,
          pointsEarned: challenge.points,
        }
      }
    });

    res.json({ message: 'Challenge approved and points awarded!' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get pending submissions
// @route   GET /api/challenges/pending
const getPendingSubmissions = async (req, res) => {
  try {
    const challenges = await Challenge.find({
      'submissions.status': 'pending'
    }).populate('submissions.student', 'name email');
    res.json(challenges);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getChallenges,
  getChallenge,
  createChallenge,
  submitChallenge,
  approveChallenge,
  getPendingSubmissions,
};
