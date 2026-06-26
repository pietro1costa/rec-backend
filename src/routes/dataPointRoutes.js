const { Router } = require('express');
const { getDataPoints } = require('../controllers/dataPointController');

const router = Router();

router.get('/', getDataPoints);

module.exports = router;
