const express = require('express');
const router = express.Router();
const tripController = require('../controllers/tripController');
const { verifyToken, verifyRole } = require('../middleware/auth');

router.use(verifyToken);

router.get('/', tripController.getAllTrips);
router.post('/', verifyRole(['Fleet Manager', 'Driver']), tripController.createTrip);
router.patch('/:id/dispatch', verifyRole(['Fleet Manager', 'Driver']), tripController.dispatchTrip);
router.patch('/:id/complete', verifyRole(['Fleet Manager', 'Driver']), tripController.completeTrip);
router.patch('/:id/cancel', verifyRole(['Fleet Manager', 'Driver']), tripController.cancelTrip);

module.exports = router;
