const express = require('express');
const router = express.Router();

const authMiddleware = require('../middleware/auth.middleware');
const { createFeatureFlag, getFeatureFlags } = require('../controllers/featureFlag.controller');

router.post('/', authMiddleware, createFeatureFlag);
router.get('/', authMiddleware, getFeatureFlags);

module.exports = router;
