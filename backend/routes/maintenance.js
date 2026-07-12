const express = require('express');
const router = express.Router();
const maintenanceController = require('../controllers/maintenanceController');
const { verifyToken, verifyRole } = require('../middleware/auth');

router.use(verifyToken);

router.get('/', maintenanceController.getAllLogs);
router.post('/', verifyRole(['Fleet Manager']), maintenanceController.createLog);
router.patch('/:id/close', verifyRole(['Fleet Manager']), maintenanceController.closeLog);

module.exports = router;
