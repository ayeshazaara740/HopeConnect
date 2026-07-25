const express = require('express');
const router = express.Router();
const { getCampaigns, getCampaignById, createCampaign } = require('../controllers/campaignController');

router.get('/', getCampaigns);
router.get('/:id', getCampaignById);
router.post('/', createCampaign);

module.exports = router;
