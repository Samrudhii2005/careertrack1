
const AppError = require('../utils/AppError');
const { STATUSES, JOB_TYPES } = require('../constants/applicationConstants');

const isValidDate = (value) => !Number.isNaN(new Date(value).getTime());

const isValidUrl = (value) => {
  try {
    const url = new URL(value);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch (error) {
    return false;
  }
};

const validateApplication = (req, res, next) => {
  const body = req.body || {};
  const text = (key) => (typeof body[key] === 'string' ? body[key].trim() : '');

  const data = {
    company: text('company'),
    role: text('role'),
    jobType: text('jobType'),
    location: text('location'),
    applicationDate: text('applicationDate'),
    jobUrl: text('jobUrl'),
    status: text('status') || 'Applied',
    interviewDate: text('interviewDate') || null,
    salary: text('salary'),
    notes: text('notes'),
  };

  const errors = [];
  const add = (field, message) => errors.push({ field, message });

  if (!data.company) add('company', 'Company name is required');
  else if (data.company.length > 100) add('company', 'Company name must be at most 100 characters');

  if (!data.role) add('role', 'Job role is required');
  else if (data.role.length > 100) add('role', 'Job role must be at most 100 characters');

  if (!JOB_TYPES.includes(data.jobType)) add('jobType', 'Type must be one of: ' + JOB_TYPES.join(', '));

  if (!data.location) add('location', 'Location is required');
  else if (data.location.length > 100) add('location', 'Location must be at most 100 characters');

  if (!data.applicationDate) add('applicationDate', 'Application date is required');
  else if (!isValidDate(data.applicationDate)) add('applicationDate', 'Application date is not a valid date');

  if (!data.jobUrl) add('jobUrl', 'Job posting URL is required');
  else if (!isValidUrl(data.jobUrl)) add('jobUrl', 'Job URL must start with http:// or https://');

  if (!STATUSES.includes(data.status)) add('status', 'Status must be one of: ' + STATUSES.join(', '));

  if (data.interviewDate && !isValidDate(data.interviewDate)) add('interviewDate', 'Interview date is not a valid date');

  if (data.salary.length > 50) add('salary', 'Salary must be at most 50 characters');
  if (data.notes.length > 1000) add('notes', 'Notes must be at most 1000 characters');

  if (errors.length > 0) {
    const error = new AppError('Validation failed', 400);
    error.errors = errors;
    return next(error);
  }

  req.body = data;
  next();
};

module.exports = validateApplication;
