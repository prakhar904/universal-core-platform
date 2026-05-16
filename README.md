# Core Platform

Backend API service for OpenCalw modular starter.

## Responsibilities

- expose chat and agent endpoints
- register and expose plugin tools
- route chat requests to runtime

## Run

```bash
npm run dev -w @opencalw/core-platform
```

## Endpoints

- `GET /health`
- `GET /plugins`
- `GET /agents`
- `POST /agents`
- `POST /chat`
- `POST /tools/:pluginId/:toolName`

## Key file

- `src/server.js`
