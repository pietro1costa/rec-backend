const recifeApiService = require('../services/recifeApiService');

async function getDataPoints(req, res) {
  try {
    const data = await recifeApiService.fetchEscolas();
    return res.json({
      success: true,
      source: 'Dados Recife - Escolas',
      count: data.length,
      data,
    });
  } catch (err) {
    return res.status(500).json({ error: 'Erro ao buscar dados da API Dados Recife', message: err.message });
  }
}

module.exports = { getDataPoints };
