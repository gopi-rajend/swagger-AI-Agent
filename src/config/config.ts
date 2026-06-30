import dotenv from 'dotenv';

dotenv.config();

export interface AppConfig {
  port: number;
  logLevel: string;
}

export const loadConfig = (): AppConfig => {
  const port = Number(process.env.PORT) || 4000;
  const logLevel = process.env.LOG_LEVEL || 'info';

  return { port, logLevel };
};
