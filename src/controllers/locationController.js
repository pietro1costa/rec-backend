const locationService = require('../services/locationService');

function createLocation(req, res) {
  try {
    const { userId, latitude, longitude, timestamp } = req.body;

    if (!userId || latitude == null || longitude == null) {
      return res.status(400).json({ error: 'Campos obrigatórios: userId, latitude, longitude' });
    }

    const entry = locationService.saveLocation({ userId, latitude, longitude, timestamp });
    return res.status(201).json({ success: true, message: 'Localização salva', data: entry });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

function getLocationsByUser(req, res) {
  try {
    const { userId } = req.params;
    const data = locationService.getLocationsByUser(userId);

    if (data.length === 0) {
      return res.status(404).json({ message: 'Nenhuma localização encontrada', data: [] });
    }

    return res.json({ success: true, count: data.length, data });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

module.exports = { createLocation, getLocationsByUser };
