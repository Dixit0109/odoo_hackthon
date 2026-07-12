const express = require('express');
const router = express.Router();
const driverController = require('../controllers/driverController');
const { verifyToken, verifyRole } = require('../middleware/auth');

router.use(verifyToken);

router.get('/', driverController.getAllDrivers);
router.post('/', verifyRole(['Fleet Manager', 'Safety Officer']), driverController.createDriver);
router.patch('/:id/status', verifyRole(['Fleet Manager', 'Safety Officer']), driverController.updateDriverStatus);
router.put('/:id', verifyRole(['Fleet Manager', 'Safety Officer']), driverController.updateDriver);

module.exports = router;
