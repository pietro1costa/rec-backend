# Pieto Backend

Backend API para integração com Dados Recife e rastreamento de localização.

## Setup

```bash
npm install
cp .env.example .env
npm run dev
```

Backend roda em `http://localhost:3000`

## Integração com Dados Recife

Integra com a API CKAN do Portal de Dados Abertos do Recife.

**Dataset utilizado:** Escolas do Recife
- **URL:** https://dados.recife.pe.gov.br
- **Resource ID:** `0f23c0f9-3d3d-47d8-8b65-e8be53df2ce8`
- **Dados:** Latitude, Longitude, Nome, Endereço

**Features:**
- Cache de 1 hora
- Fallback com dados reais se API indisponível
- Calcula proximidade via Haversine

## API Endpoints

### POST `/api/locations`
Salva localização do usuário e retorna dados próximos da API Dados Recife.

**Request:**
```json
{
  "userId": "user123",
  "latitude": -8.2632,
  "longitude": -34.8744,
  "timestamp": "2024-01-01T10:00:00Z"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": 1704096000000,
    "userId": "user123",
    "latitude": -8.2632,
    "longitude": -34.8744,
    "timestamp": "2024-01-01T10:00:00Z",
    "nearbyPoints": [
      {
        "id": 1,
        "name": "Escola Estadual Professor Amorim Lima",
        "latitude": -8.2632,
        "longitude": -34.8744,
        "category": "Escola",
        "description": "Av. Dantas Barreto",
        "distance": 0.15
      }
    ]
  }
}
```

### GET `/api/locations/:userId`
Retorna histórico de localizações do usuário com dados próximos.

**Response:**
```json
{
  "success": true,
  "count": 3,
  "data": [...]
}
```

### GET `/api/data-points`
Retorna lista de dados do API Dados Recife (escolas em Recife).

**Response:**
```json
{
  "success": true,
  "source": "Dados Recife - Escolas",
  "count": 50,
  "data": [...]
}
```

### GET `/health`
Health check endpoint.
