const Organization = require('../models/Organization');

exports.createOrganisation = async (req, res) => {
  try {
    const { name, description } = req.body;

    if (!name) {
      return res.status(400).json({ success: false, message: 'Organization name is required' });
    }

    const organization = new Organization({
      name,
      description: description || ''
    });

    await organization.save();

    return res.status(201).json({
      success: true,
      message: 'Organization created successfully',
      organization
    });
  } catch (error) {
    console.error('Create organization error:', error);
    return res.status(500).json({ success: false, message: 'Internal server error' });
  }
};

exports.getOrganizations = async (req, res) => {
  try {
    const organizations = await Organization.find();

    return res.status(200).json({
      success: true,
      message: 'Organizations retrieved successfully',
      organizations
    });
  } catch (error) {
    console.error('Get organizations error:', error);
    return res.status(500).json({ success: false, message: 'Internal server error' });
  }
};
