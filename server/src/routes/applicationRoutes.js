
const express = require('express');
const controller = require('../controllers/applicationController');
const validateApplication = require('../middleware/validateApplication');
const validateObjectId = require('../middleware/validateObjectId');

const router = express.Router();

router.get('/stats', controller.getStats);

router.route('/').get(controller.getApplications).post(validateApplication, controller.createApplication);

router
  .route('/:id')
  .get(validateObjectId, controller.getApplicationById)
  .put(validateObjectId, validateApplication, controller.updateApplication)
  .delete(validateObjectId, controller.deleteApplication);

module.exports = router;
