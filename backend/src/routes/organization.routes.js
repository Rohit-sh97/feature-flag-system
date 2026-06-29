const express = require('express');
const router = express.Router();

const { createOrganisation, getOrganizations } = require('../controllers/organization.controller');

router.post('/', createOrganisation);
router.get('/', getOrganizations);

module.exports = router;
