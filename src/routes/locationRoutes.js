const { Router } = require('express');
const { createLocation, getLocationsByUser } = require('../controllers/locationController');

const router = Router();

router.post('/', createLocation);
router.get('/:userId', getLocationsByUser);

module.exports = router;
