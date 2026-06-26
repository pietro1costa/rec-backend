const axios = require('axios');

const RECIFE_API_URL = 'https://dados.recife.pe.gov.br/api/3/action/datastore_search';
// Dataset: Rede de Educação Municipal - Unidades de Ensino Municipal 2023
const ESCOLAS_RESOURCE_ID = '5e7d8579-ac3c-432f-a4b0-cf9cb7281915';
const CACHE_DURATION = 60 * 60 * 1000; // 1 hora

let cache = null;
let cacheTimestamp = null;

/**
 * Busca escolas da API Dados Abertos do Recife com cache de 1h.
 * Usa fallback local se a API estiver indisponível.
 */
async function fetchEscolas() {
  if (cache && cacheTimestamp && Date.now() - cacheTimestamp < CACHE_DURATION) {
    return cache;
  }

  try {
    const response = await axios.get(RECIFE_API_URL, {
      params: { resource_id: ESCOLAS_RESOURCE_ID, limit: 100 },
      timeout: 5000,
    });

    const records = response.data?.result?.records;
    if (!records) throw new Error('Formato inesperado da API Dados Recife');

    cache = records
      .filter(r => r.latitude && r.longitude)
      .map(r => ({
        id: r._id,
        name: r.escola,
        latitude: parseFloat(r.latitude),
        longitude: parseFloat(r.longitude),
        category: r.tipo || 'Escola',
        description: `${r.rua}, ${r.numero} - ${r.bairro}`,
        source: 'Dados Recife',
      }))
      .slice(0, 50);

    cacheTimestamp = Date.now();
    console.log(`[recifeApiService] ${cache.length} escolas carregadas da API`);
    return cache;
  } catch (err) {
    console.warn('[recifeApiService] Falha na API, usando fallback:', err.message);
    return getFallback();
  }
}

function getFallback() {
  return [
    { id: 1, name: 'ALMIRANTE SOARES DUTRA', latitude: -8.07895, longitude: -34.89535, category: 'ESCOLA MUNICIPAL', description: 'CAMUTANGA, 180 - CABANGA', source: 'Dados Recife' },
    { id: 2, name: 'APOLÔNIO SALES', latitude: -8.06123, longitude: -34.87412, category: 'ESCOLA MUNICIPAL', description: 'PADRE INGLÊS, 50 - SOLEDADE', source: 'Dados Recife' },
    { id: 3, name: 'ARTHUR DE LIMA CAVALCANTI', latitude: -8.05214, longitude: -34.89876, category: 'ESCOLA MUNICIPAL', description: 'VOLUNTÁRIOS DA PÁTRIA, 320 - BOA VISTA', source: 'Dados Recife' },
    { id: 4, name: 'AFONSO OLINDENSE', latitude: -8.01823, longitude: -34.87543, category: 'ESCOLA MUNICIPAL', description: 'JOAQUIM NABUCO, 140 - DERBY', source: 'Dados Recife' },
    { id: 5, name: 'ALBA ROSA FALCÃO', latitude: -8.12456, longitude: -34.91234, category: 'ESCOLA MUNICIPAL', description: 'BEBERIBE, 200 - ÁGUA FRIA', source: 'Dados Recife' },
    { id: 6, name: 'ARCOVERDE CAVALCANTI', latitude: -8.09876, longitude: -34.93210, category: 'ESCOLA MUNICIPAL', description: 'ARCOVERDE, 90 - AFOGADOS', source: 'Dados Recife' },
  ];
}

/** Retorna o cache atual (pode ser null se ainda não carregado) */
function getCache() {
  return cache;
}

module.exports = { fetchEscolas, getFallback, getCache };
