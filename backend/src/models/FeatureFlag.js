const mongoose = require('mongoose');

const featureFlagSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true
    },
    key: {
      type: String,
      required: true,
      unique: true
    },
    description: String,
    enabled: {
      type: Boolean,
      default: false
    },
    organizationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Organization'
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('FeatureFlag', featureFlagSchema);
