const FeatureFlag = require('../models/FeatureFlag');

exports.createFeatureFlag = async (req, res) => {
  try {
    const { name, key, description, enabled, organizationId } = req.body;

    if (!name || !key) {
      return res.status(400).json({ message: 'Name and key are required' });
    }

    const existingFlag = await FeatureFlag.findOne({ key });
    if (existingFlag) {
      return res.status(400).json({ message: 'Feature flag key already exists' });
    }

    const newFeatureFlag = new FeatureFlag({
      name,
      key,
      description,
      enabled: enabled === true || enabled === 'true',
      organizationId,
      createdBy: req.user ? req.user.id : undefined
    });

    await newFeatureFlag.save();

    return res.status(201).json({ message: 'Feature flag created successfully', featureFlag: newFeatureFlag });
  } catch (error) {
    console.error('Create feature flag error:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

exports.getFeatureFlags = async (req, res) => {
  try {
    const featureFlags = await FeatureFlag.find()
      .populate('organizationId', 'name description')
      .populate('createdBy', 'name email');

    return res.status(200).json({ message: 'Feature flags retrieved successfully', featureFlags });
  } catch (error) {
    console.error('Get feature flags error:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};
