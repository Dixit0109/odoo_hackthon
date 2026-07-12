const express = require('express');
const router = express.Router();
const vehicleController = require('../controllers/vehicleController');
const { verifyToken, verifyRole } = require('../middleware/auth');

router.use(verifyToken);

router.get('/', vehicleController.getAllVehicles);
router.post('/', verifyRole(['Fleet Manager']), vehicleController.createVehicle);
router.patch('/:id/status', verifyRole(['Fleet Manager', 'Safety Officer']), vehicleController.updateVehicleStatus);
router.put('/:id', verifyRole(['Fleet Manager']), vehicleController.updateVehicle);

module.exports = router;
