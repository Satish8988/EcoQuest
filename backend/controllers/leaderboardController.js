const User = require('../models/User');

// @desc    Get leaderboard
// @route   GET /api/leaderboard
const getLeaderboard = async (req, res) => {
  try {
    const users = await User.find({ role: 'student' })
      .select('name school points level badges completedChallenges')
      .sort({ points: -1 })
      .limit(50);

    const leaderboard = users.map((user, index) => ({
      rank: index + 1,
      name: user.name,
      school: user.school,
      points: user.points,
      level: user.level,
      badges: user.badges.length,
      challenges: user.completedChallenges.length,
    }));

    res.json(leaderboard);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getLeaderboard };
