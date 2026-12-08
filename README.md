# Real-time Collaboration Platform

A starter monorepo for a real-time collaboration platform. The frontend is a React + TypeScript application; the backend is an Express + Socket.IO service backed by MongoDB through Mongoose.

## Requirements

- Node.js LTS
- npm
- MongoDB running locally or a MongoDB connection URI

## Setup

1. Copy `.env.example` to `.env` (or `backend/.env`) and set `MONGODB_URI` if your database URI differs from the local default.
2. Optionally copy `frontend/.env.example` to `frontend/.env` to set the API URL.
3. Install dependencies and start both apps:

```sh
npm install
npm run dev
```

The frontend runs at <http://localhost:5173> and checks the backend API at <http://localhost:3001/health>. The backend connects to MongoDB before listening on port 3001.

## Useful commands

```sh
npm run build
npm run typecheck
```

Never add secrets to source control. See [AGENTS.md](AGENTS.md) for project and AI-agent instructions.