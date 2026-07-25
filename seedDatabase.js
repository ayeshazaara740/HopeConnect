#!/usr/bin/env node
/**
 * HopeConnect Database Seeder
 * Seeds the platform with realistic campaign, donation, and volunteer data
 */

const mongoose = require('mongoose');
const Campaign = require('./models/Campaign');
const Donation = require('./models/Donation');
const Volunteer = require('./models/Volunteer');

async function seedDatabase() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/hopeconnect');
    console.log('Connected to MongoDB');

    // Clear existing data
    await Campaign.deleteMany({});
    await Donation.deleteMany({});
    await Volunteer.deleteMany({});

    // Campaigns
    const campaigns = [
      { title: 'Education for Underprivileged Children', category: 'Education', description: 'Provide quality education to 500+ underprivileged children in rural areas.', goal: 100000, raised: 67500, image: '/images/education/32.jpeg', location: 'Delhi, India', urgency: 'Active', featured: true, tags: ['Education', 'Children', 'Schools'], donors: 145 },
      { title: 'Clean Water Initiative', category: 'Food', description: 'Install water filtration systems in 10 villages lacking clean drinking water.', goal: 150000, raised: 98000, image: '/images/food%20-%20Copy/56.jpeg', location: 'Rajasthan, India', urgency: 'Active', featured: true, tags: ['Water', 'Health', 'Rural'], donors: 187 },
      { title: 'Medical Relief Camp 2025', category: 'Healthcare', description: 'Conduct free medical camps and health awareness sessions for 1000+ people.', goal: 80000, raised: 72500, image: '/images/health/68.jpeg', location: 'Mumbai, India', urgency: 'Urgent', featured: true, tags: ['Healthcare', 'Medical', 'Community'], donors: 92 },
      { title: 'Disaster Relief Fund', category: 'Disaster Relief', description: 'Emergency aid for communities affected by natural disasters.', goal: 500000, raised: 320000, image: '/images/disaster/21.jpeg', location: 'Pan-India', urgency: 'Urgent', featured: false, tags: ['Emergency', 'Relief', 'Disaster'], donors: 1203 },
      { title: 'Women Empowerment Through Skills', category: 'Women', description: 'Provide vocational training to 200 women for economic independence.', goal: 120000, raised: 89500, image: '/images/women/80.jpeg', location: 'Bangalore, India', urgency: 'Active', featured: true, tags: ['Women', 'Empowerment', 'Skills'], donors: 156 },
      { title: 'Wildlife Conservation Project', category: 'Environment', description: 'Protect endangered species and restore natural habitats.', goal: 200000, raised: 145000, image: '/images/environment/44.jpeg', location: 'Western Ghats, India', urgency: 'Active', featured: false, tags: ['Environment', 'Wildlife', 'Conservation'], donors: 234 },
      { title: 'Animal Welfare Fund', category: 'Animals', description: 'Support animal rescue, rehabilitation, and adoption centers.', goal: 75000, raised: 58200, image: '/images/animal/9.jpeg', location: 'Pan-India', urgency: 'Active', featured: false, tags: ['Animals', 'Welfare', 'Rescue'], donors: 87 },
      { title: 'Children\'s Healthcare Initiative', category: 'Healthcare', description: 'Provide pediatric healthcare and vaccinations to underserved areas.', goal: 90000, raised: 73400, image: '/images/health/67.jpeg', location: 'Hyderabad, India', urgency: 'Active', featured: false, tags: ['Children', 'Healthcare', 'Vaccination'], donors: 128 },
      { title: 'Food Security Program', category: 'Food', description: 'Distribute nutritious meals to 500 families in food-insecure areas.', goal: 60000, raised: 45600, image: '/images/food%20-%20Copy/55.jpeg', location: 'Chennai, India', urgency: 'Active', featured: false, tags: ['Food', 'Nutrition', 'Security'], donors: 102 },
      { title: 'Rural Education Technology', category: 'Education', description: 'Set up digital learning centers in 20 remote schools.', goal: 180000, raised: 125000, image: '/images/education/31.jpeg', location: 'Madhya Pradesh, India', urgency: 'Active', featured: false, tags: ['Education', 'Technology', 'Rural'], donors: 167 },
      { title: 'Mental Health Awareness Campaign', category: 'Healthcare', description: 'Conduct mental health workshops and counseling sessions.', goal: 50000, raised: 38700, image: '/images/health/66.jpeg', location: 'Pan-India', urgency: 'Active', featured: false, tags: ['Mental Health', 'Awareness', 'Wellness'], donors: 73 },
      { title: 'Elderly Care Homes Support', category: 'Healthcare', description: 'Provide care and support to underfunded elderly care facilities.', goal: 85000, raised: 61200, image: '/images/health/65.jpeg', location: 'Delhi, India', urgency: 'Active', featured: false, tags: ['Elderly', 'Care', 'Support'], donors: 98 },
      { title: 'LGBTQ+ Rights Advocacy', category: 'Women', description: 'Support programs for LGBTQ+ community safety and inclusion.', goal: 70000, raised: 52300, image: '/images/women/79.jpeg', location: 'Pan-India', urgency: 'Active', featured: false, tags: ['Rights', 'Advocacy', 'Inclusion'], donors: 64 },
      { title: 'Sustainable Livelihoods Project', category: 'Women', description: 'Create sustainable income opportunities for marginalized communities.', goal: 140000, raised: 103500, image: '/images/women/78.jpeg', location: 'Odisha, India', urgency: 'Active', featured: false, tags: ['Livelihoods', 'Sustainability', 'Empowerment'], donors: 176 },
      { title: 'Plastic-Free India Initiative', category: 'Environment', description: 'Reduce plastic waste through awareness and recycling programs.', goal: 110000, raised: 82100, image: '/images/environment/43.jpeg', location: 'Pan-India', urgency: 'Active', featured: false, tags: ['Environment', 'Recycling', 'Sustainability'], donors: 201 },
    ];

    await Campaign.insertMany(campaigns);
    console.log(`✓ ${campaigns.length} campaigns seeded`);

    // Donations (30 recent)
    const donationTexts = [
      { donor: 'Rajesh Kumar', amount: 5000, campaign: 0 },
      { donor: 'Priya Sharma', amount: 3500, campaign: 1 },
      { donor: 'Anonymous', amount: 2000, campaign: 2 },
      { donor: 'Amit Patel', amount: 7500, campaign: 3 },
      { donor: 'Sneha Gupta', amount: 1500, campaign: 4 },
      { donor: 'Vikas Reddy', amount: 4200, campaign: 5 },
      { donor: 'Neha Singh', amount: 2500, campaign: 6 },
      { donor: 'Rohit Verma', amount: 6000, campaign: 0 },
      { donor: 'Anjali Desai', amount: 3000, campaign: 1 },
      { donor: 'Karan Malhotra', amount: 8000, campaign: 2 },
      { donor: 'Anonymous', amount: 5500, campaign: 3 },
      { donor: 'Divya Nair', amount: 2000, campaign: 4 },
      { donor: 'Arun Krishnan', amount: 4800, campaign: 5 },
      { donor: 'Pooja Joshi', amount: 3200, campaign: 6 },
      { donor: 'Sanjay Rao', amount: 7000, campaign: 7 },
      { donor: 'Meera Bhat', amount: 2500, campaign: 8 },
      { donor: 'Vikram Singh', amount: 5100, campaign: 9 },
      { donor: 'Sakshi Mehta', amount: 1800, campaign: 10 },
      { donor: 'Anonymous', amount: 6500, campaign: 11 },
      { donor: 'Harsh Agarwal', amount: 3500, campaign: 12 },
      { donor: 'Ritika Verma', amount: 4200, campaign: 0 },
      { donor: 'Arjun Kapoor', amount: 2800, campaign: 1 },
      { donor: 'Zara Khan', amount: 5900, campaign: 2 },
      { donor: 'Nirav Patel', amount: 3600, campaign: 3 },
      { donor: 'Isha Reddy', amount: 4100, campaign: 4 },
      { donor: 'Siddharth Singh', amount: 7200, campaign: 5 },
      { donor: 'Anonymous', amount: 2300, campaign: 6 },
      { donor: 'Prateek Nair', amount: 5800, campaign: 7 },
      { donor: 'Yuki Tanaka', amount: 3900, campaign: 8 },
      { donor: 'Amelia Rose', amount: 6700, campaign: 9 },
    ];

    const donations = donationTexts.map((d, idx) => ({
      donorName: d.donor,
      donorEmail: d.donor.toLowerCase().replace(/\s/g, '') + '@example.com',
      campaignId: campaigns[d.campaign]._id,
      amount: d.amount,
      frequency: Math.random() > 0.85 ? 'monthly' : 'one-time',
      anonymous: d.donor === 'Anonymous',
      paymentStatus: 'completed',
      createdAt: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000)
    }));

    await Donation.insertMany(donations);
    console.log(`✓ ${donations.length} donations seeded`);

    // Volunteers
    const volunteers = [
      { name: 'Rajesh Kumar', email: 'rajesh@example.com', phone: '9876543210', city: 'Delhi', skills: 'Teaching, Mentoring', availability: 'Weekends', language: 'English, Hindi', emergencyContact: 'Priya Kumar - 9876543211', status: 'approved', hoursCompleted: 45 },
      { name: 'Priya Sharma', email: 'priya@example.com', phone: '9876543212', city: 'Mumbai', skills: 'Healthcare, First Aid', availability: 'Flexible', language: 'English, Marathi', emergencyContact: 'Arjun Sharma - 9876543213', status: 'approved', hoursCompleted: 38 },
      { name: 'Amit Patel', email: 'amit@example.com', phone: '9876543214', city: 'Bangalore', skills: 'IT, Web Development', availability: 'Weekdays', language: 'English', emergencyContact: 'Neha Patel - 9876543215', status: 'approved', hoursCompleted: 52 },
      { name: 'Sneha Gupta', email: 'sneha@example.com', phone: '9876543216', city: 'Delhi', skills: 'Writing, Content', availability: 'Flexible', language: 'English, Hindi', emergencyContact: 'Vikram Gupta - 9876543217', status: 'approved', hoursCompleted: 28 },
      { name: 'Vikas Reddy', email: 'vikas@example.com', phone: '9876543218', city: 'Hyderabad', skills: 'Logistics, Coordination', availability: 'Weekends', language: 'English, Telugu', emergencyContact: 'Sanjana Reddy - 9876543219', status: 'approved', hoursCompleted: 61 },
      { name: 'Neha Singh', email: 'neha@example.com', phone: '9876543220', city: 'Pune', skills: 'Event Management', availability: 'Flexible', language: 'English, Hindi, Marathi', emergencyContact: 'Arun Singh - 9876543221', status: 'approved', hoursCompleted: 35 },
      { name: 'Rohit Verma', email: 'rohit@example.com', phone: '9876543222', city: 'Delhi', skills: 'Photography, Media', availability: 'Weekends', language: 'English, Hindi', emergencyContact: 'Anjali Verma - 9876543223', status: 'pending', hoursCompleted: 0 },
      { name: 'Anjali Desai', email: 'anjali@example.com', phone: '9876543224', city: 'Ahmedabad', skills: 'Teaching, Languages', availability: 'Weekdays', language: 'English, Gujarati, Spanish', emergencyContact: 'Vikram Desai - 9876543225', status: 'approved', hoursCompleted: 42 },
    ];

    await Volunteer.insertMany(volunteers);
    console.log(`✓ ${volunteers.length} volunteers seeded`);

    console.log('\n✓ Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Seeding error:', error);
    process.exit(1);
  }
}

seedDatabase();
