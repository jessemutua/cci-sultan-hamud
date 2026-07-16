// Run with: npm run seed:ministries
// Seeds a starter set of ministries so the site isn't empty at launch.
// No images are attached here on purpose — the site already shows a clean
// "CCI Sultan Hamud" placeholder wherever a ministry has no cover photo yet.
// Add real photos/descriptions any time from the admin dashboard's Ministries tab.
require('dotenv').config();
const mongoose = require('mongoose');
const Ministry = require('../src/models/Ministry');

const starterMinistries = [
  {
    name: 'Pastoral Ministry',
    description:
      'Provides spiritual oversight, counsel, and care for the congregation — leading in the Word, prayer, and shepherding members through every season of life.',
    leaderRole: 'Lead Pastor',
    order: 1,
  },
  {
    name: 'Youth Ministry',
    description:
      'Disciples and mentors the church\'s young people, running youth services, fellowship, and outreach that speaks directly to their world.',
    leaderRole: 'Youth Coordinator',
    order: 2,
  },
  {
    name: 'Broadcast Ministry',
    description:
      'Handles sound, livestreaming, and media so services and events reach both the sanctuary and those joining from home.',
    leaderRole: 'Broadcast Lead',
    order: 3,
  },
  {
    name: 'Catering Ministry',
    description:
      'Prepares and serves meals and refreshments during church gatherings, crusades, and conferences — hospitality in action.',
    leaderRole: 'Catering Lead',
    order: 4,
  },
  {
    name: 'Hygiene Ministry',
    description:
      'Keeps the church grounds and facilities clean and welcoming for every service and event.',
    leaderRole: 'Hygiene Coordinator',
    order: 5,
  },
];

async function run() {
  await mongoose.connect(process.env.MONGO_URI);

  for (const m of starterMinistries) {
    await Ministry.findOneAndUpdate(
      { name: m.name },
      { $setOnInsert: m },
      { upsert: true, new: true }
    );
    console.log(`Ready: ${m.name}`);
  }

  console.log('Ministries seeded.');
  process.exit(0);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
