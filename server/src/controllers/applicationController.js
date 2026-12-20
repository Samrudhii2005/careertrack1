
const Application = require('../models/Application');
const AppError = require('../utils/AppError');
const asyncHandler = require('../utils/asyncHandler');
const { STATUSES } = require('../constants/applicationConstants');

// Escape characters that have special meaning in regular expressions,
// so a search for "C++" is treated as plain text.
const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// GET /api/applications?search=&status=&sort=newest|oldest&limit=
const getApplications = asyncHandler(async (req, res) => {
  const { search, status, sort, limit } = req.query;
  const filter = {};

  if (typeof status === 'string' && status) {
    if (!STATUSES.includes(status)) {
      throw new AppError('Invalid status filter. Use one of: ' + STATUSES.join(', '), 400);
    }
    filter.status = status;
  }

  const term = typeof search === 'string' ? search.trim() : '';
  if (term) {
    const regex = new RegExp(escapeRegex(term), 'i');
    filter.$or = [{ company: regex }, { role: regex }];
  }

  const direction = sort === 'oldest' ? 1 : -1;
  let query = Application.find(filter).sort({ applicationDate: direction, createdAt: -1 });

  const parsedLimit = parseInt(limit, 10);
  if (parsedLimit > 0) query = query.limit(Math.min(parsedLimit, 100));

  const applications = await query;
  res.status(200).json({ success: true, count: applications.length, data: applications });
});

// GET /api/applications/stats  (counts come from MongoDB, nothing is hardcoded)
const getStats = asyncHandler(async (req, res) => {
  const grouped = await Application.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }]);

  const stats = { total: 0, applied: 0, interview: 0, selected: 0, rejected: 0 };
  grouped.forEach(({ _id, count }) => {
    stats.total += count;
    const key = String(_id).toLowerCase();
    if (STATUSES.map((s) => s.toLowerCase()).includes(key)) stats[key] = count;
  });

  res.status(200).json({ success: true, data: stats });
});

// GET /api/applications/:id
const getApplicationById = asyncHandler(async (req, res) => {
  const application = await Application.findById(req.params.id);
  if (!application) throw new AppError('Application not found', 404);
  res.status(200).json({ success: true, data: application });
});

// POST /api/applications
const createApplication = asyncHandler(async (req, res) => {
  const application = await Application.create(req.body);
  res.status(201).json({ success: true, message: 'Application created successfully', data: application });
});

// PUT /api/applications/:id
const updateApplication = asyncHandler(async (req, res) => {
  const application = await Application.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!application) throw new AppError('Application not found', 404);
  res.status(200).json({ success: true, message: 'Application updated successfully', data: application });
});

// DELETE /api/applications/:id
const deleteApplication = asyncHandler(async (req, res) => {
  const application = await Application.findByIdAndDelete(req.params.id);
  if (!application) throw new AppError('Application not found', 404);
  res.status(200).json({ success: true, message: 'Application deleted successfully', data: { _id: application._id } });
});

module.exports = {
  getApplications,
  getStats,
  getApplicationById,
  createApplication,
  updateApplication,
  deleteApplication,
};
