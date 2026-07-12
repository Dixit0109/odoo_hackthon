const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const User = require('./models/User');
require('dotenv').config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/transitops';
const API_URL = 'http://localhost:5050/api/auth';

async function runTests() {
  console.log('--- STARTING AUTH INTEGRATION TESTS ---');

  // Connect to DB directly to verify password hashing
  await mongoose.connect(MONGO_URI);
  console.log('Connected to MongoDB directly.');

  // Clean up any test users first
  const testEmail = 'testing_new_user@test.com';
  await User.deleteOne({ email: testEmail });
  console.log(`Deleted existing test user ${testEmail} if any.`);

  // Test 1: Register User via API
  console.log('\nTest 1: Register user...');
  try {
    const registerRes = await fetch(`${API_URL}/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'John Test',
        email: testEmail,
        password: 'mypassword123',
        role: 'Fleet Manager'
      })
    });
    const registerData = await registerRes.json();
    console.log('Registration Response Status:', registerRes.status);
    console.log('Registration Response Data:', registerData);
    if (registerRes.status === 201 && registerData.message === 'User registered successfully') {
      console.log('✓ Registration API works.');
    } else {
      console.error('✗ Unexpected registration response');
    }
  } catch (err) {
    console.error('✗ Registration failed:', err.message);
  }

  // Test 2: Check database for hashed password (not plaintext)
  console.log('\nTest 2: Check password hashing in MongoDB...');
  const dbUser = await User.findOne({ email: testEmail });
  if (dbUser) {
    console.log('Found user in DB:', { name: dbUser.name, email: dbUser.email });
    console.log('Stored Password Hash:', dbUser.password);
    if (dbUser.password === 'mypassword123') {
      console.error('✗ ERROR: Password stored in plaintext!');
    } else if (dbUser.password.startsWith('$2b$')) {
      console.log('✓ SUCCESS: Password is encrypted (bcrypt hashed starts with $2b$).');
    } else {
      console.error('✗ WARNING: Password is encrypted but format is unknown.');
    }
  } else {
    console.error('✗ User not found in DB!');
  }

  // Test 3: Log in via API with correct credentials
  console.log('\nTest 3: Log in with correct credentials...');
  try {
    const loginRes = await fetch(`${API_URL}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: testEmail,
        password: 'mypassword123'
      })
    });
    const loginData = await loginRes.json();
    console.log('Login Response Status:', loginRes.status);
    console.log('Login Response keys:', Object.keys(loginData));
    console.log('Login Response user object:', loginData.user);
    if (loginRes.status === 200 && loginData.token && loginData.user) {
      console.log('✓ Login successful, token returned.');
      if (loginData.user.password) {
        console.error('✗ ERROR: Password returned in login response!');
      } else {
        console.log('✓ SUCCESS: Password not returned in login response.');
      }
    } else {
      console.error('✗ Invalid login response');
    }
  } catch (err) {
    console.error('✗ Login failed:', err.message);
  }

  // Test 4: Log in with incorrect credentials
  console.log('\nTest 4: Log in with incorrect credentials...');
  try {
    const loginRes = await fetch(`${API_URL}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: testEmail,
        password: 'wrongpassword'
      })
    });
    const loginData = await loginRes.json();
    console.log('Login Response Status:', loginRes.status);
    console.log('Login Response Data:', loginData);
    if (loginRes.status === 400 && loginData.error === 'Invalid credentials') {
      console.log('✓ SUCCESS: Invalid credentials rejected correctly.');
    } else {
      console.error('✗ Unexpected response:', loginRes.status, loginData);
    }
  } catch (err) {
    console.error('✗ Login error:', err.message);
  }

  // Clean up test user
  await User.deleteOne({ email: testEmail });
  console.log(`\nCleaned up test user ${testEmail}.`);

  await mongoose.disconnect();
  console.log('Disconnected from MongoDB.');
  console.log('\n--- TESTS COMPLETED ---');
}

runTests().catch(err => {
  console.error(err);
  process.exit(1);
});
