const express = require('express');
const router = express.Router();
const expenseController = require('../controllers/expenseController');
const { verifyToken, verifyRole } = require('../middleware/auth');

router.use(verifyToken);

router.get('/', expenseController.getAllFuelLogs);
router.post('/', verifyRole(['Fleet Manager', 'Driver', 'Financial Analyst']), expenseController.createFuelLog);

module.exports = router;
