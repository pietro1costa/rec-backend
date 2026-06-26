const { calculateDistance } = require('../utils/haversine');
const { getCache, getFallback } = require('./recifeApiService');

// Armazenamento em memória (substituir por DB em produção)
const userLocations = [];

/**
 * Salva localização do usuário e associa escolas próximas.
 */
function saveLocation({ userId, latitude, longitude, timestamp }) {
  const points = getCache() || getFallback();

  const nearbyPoints = points
    .map(p => ({ ...p, distance: calculateDistance(latitude, longitude, p.latitude, p.longitude) }))
    .filter(p => p.distance <= 50)
    .sort((a, b) => a.distance - b.distance);

  const entry = {
    id: Date.now(),
    userId,
    latitude,
    longitude,
    timestamp: timestamp || new Date().toISOString(),
    nearbyPoints,
  };

  userLocations.push(entry);
  return entry;
}

/**
 * Retorna histórico de localizações de um usuário.
 */
function getLocationsByUser(userId) {
  return userLocations.filter(loc => loc.userId === userId);
}

module.exports = { saveLocation, getLocationsByUser };
