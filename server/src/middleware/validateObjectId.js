
const AppError = require('../utils/AppError');

const validateObjectId = (req, res, next) => {
  if (!/^[a-fA-F0-9]{24}$/.test(req.params.id)) {
    return next(new AppError('Invalid application ID', 400));
  }
  next();
};

module.exports = validateObjectId;
