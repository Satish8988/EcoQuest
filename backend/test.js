const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

mongoose.connect(process.env.MONGO_URI).then(async () => {
  console.log('Connected!');
  const User = require('./models/User');
  try {
    const user = await User.create({
      name: 'Test',
      email: 'test99@test.com',
      password: '123456',
      role: 'student',
    });
    console.log('User created:', user.name);
  } catch(e) {
    console.log('Error:', e.message);
    console.log('Stack:', e.stack);
  }
  process.exit();
});
