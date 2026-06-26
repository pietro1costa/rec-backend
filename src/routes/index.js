const { Router } = require('express');
const locationRoutes = require('./locationRoutes');
const dataPointRoutes = require('./dataPointRoutes');

const router = Router();

router.use('/locations', locationRoutes);
router.use('/data-points', dataPointRoutes);

module.exports = router;
