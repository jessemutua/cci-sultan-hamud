// Run with: npm run seed:admin
// Reads ADMIN_USERNAME and ADMIN_PASSWORD from .env and creates (or updates)
// the single admin account used to log into the dashboard.
require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const Admin = require('../src/models/Admin');

async function run() {
  await mongoose.connect(process.env.MONGO_URI);

  const username = process.env.ADMIN_USERNAME || 'admin';
  const password = process.env.ADMIN_PASSWORD;

  if (!password) {
    console.error('Set ADMIN_PASSWORD in your .env before seeding.');
    process.exit(1);
  }

  const passwordHash = await bcrypt.hash(password, 10);

  const admin = await Admin.findOneAndUpdate(
    { username },
    { username, passwordHash, displayName: 'CCI Sultan Hamud Admin' },
    { upsert: true, new: true }
  );

  console.log(`Admin ready: ${admin.username}`);
  process.exit(0);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
