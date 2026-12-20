
const mongoose = require('mongoose');
const { STATUSES, JOB_TYPES } = require('../constants/applicationConstants');

const applicationSchema = new mongoose.Schema(
  {
    company: {
      type: String,
      required: [true, 'Company name is required'],
      trim: true,
      maxlength: [100, 'Company name must be at most 100 characters'],
    },
    role: {
      type: String,
      required: [true, 'Job role is required'],
      trim: true,
      maxlength: [100, 'Job role must be at most 100 characters'],
    },
    jobType: {
      type: String,
      required: [true, 'Application type is required'],
      enum: { values: JOB_TYPES, message: 'Type must be one of: ' + JOB_TYPES.join(', ') },
    },
    location: {
      type: String,
      required: [true, 'Location is required'],
      trim: true,
      maxlength: [100, 'Location must be at most 100 characters'],
    },
    applicationDate: {
      type: Date,
      required: [true, 'Application date is required'],
    },
    jobUrl: {
      type: String,
      required: [true, 'Job posting URL is required'],
      trim: true,
      match: [new RegExp('^https?://.+', 'i'), 'Job URL must start with http:// or https://'],
    },
    status: {
      type: String,
      enum: { values: STATUSES, message: 'Status must be one of: ' + STATUSES.join(', ') },
      default: 'Applied',
    },
    interviewDate: { type: Date, default: null },
    salary: { type: String, trim: true, maxlength: [50, 'Salary must be at most 50 characters'], default: '' },
    notes: { type: String, trim: true, maxlength: [1000, 'Notes must be at most 1000 characters'], default: '' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Application', applicationSchema);
