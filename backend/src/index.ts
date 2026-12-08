import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';
import { createServer } from 'node:http';
import { fileURLToPath } from 'node:url';
import { Server } from 'socket.io';
import { connectToDatabase } from './config/database.js';

dotenv.config({ path: fileURLToPath(new URL('../.env', import.meta.url)) });
dotenv.config({ path: fileURLToPath(new URL('../../.env', import.meta.url)) });

const app = express();
const port = Number(process.env.PORT ?? 3001);
const clientOrigin = process.env.CLIENT_ORIGIN ?? 'http://localhost:5173';

app.use(cors({ origin: clientOrigin }));
app.use(express.json());

app.get('/health', (_request, response) => {
  response.json({ status: 'ok', service: 'realtime-collaboration-api' });
});

const httpServer = createServer(app);
const io = new Server(httpServer, { cors: { origin: clientOrigin } });

io.on('connection', (socket) => {
  console.info(`Socket connected: ${socket.id}`);
  socket.on('disconnect', () => console.info(`Socket disconnected: ${socket.id}`));
});

async function startServer(): Promise<void> {
  try {
    await connectToDatabase();
    httpServer.listen(port, () => {
      console.info(`API and collaboration socket listening on http://localhost:${port}`);
    });
  } catch (error) {
    console.error('Backend startup failed:', error);
    process.exitCode = 1;
  }
}

void startServer();