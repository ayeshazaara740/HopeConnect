const Donation = require('../models/Donation');
const Campaign = require('../models/Campaign');

async function createDonation(req, res) {
  try {
    const donation = new Donation(req.body);
    await donation.save();

    if (donation.campaignId) {
      const campaign = await Campaign.findById(donation.campaignId);
      if (campaign) {
        campaign.raised += donation.amount;
        campaign.donors += 1;
        await campaign.save();
      }
    }

    res.status(201).json({ message: 'Donation completed', donation });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}

async function getDonations(req, res) {
  try {
    const donations = await Donation.find().sort({ createdAt: -1 }).limit(30);
    res.json(donations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

module.exports = { createDonation, getDonations };
