import http from 'http';
import { createApp } from './app';
import { loadConfig } from '../config/config';
import { logger } from './middlewares/logger';

const config = loadConfig();
const app = createApp();
const server = http.createServer(app);

const port = config.port;

server.listen(port, () => {
  logger.info(`Swagger AI Agent server listening on port ${port}`);
});

process.on('SIGTERM', () => {
  logger.info('SIGTERM received, shutting down server');
  server.close(() => {
    logger.info('Server closed');
  });
});

process.on('SIGINT', () => {
  logger.info('SIGINT received, shutting down server');
  server.close(() => {
    logger.info('Server closed');
  });
});
