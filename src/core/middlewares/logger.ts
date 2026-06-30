import { AppConfig, loadConfig } from '../../config/config';

interface Logger {
  info: (msg: string) => void;
  error: (msg: string, err?: unknown) => void;
}

const config: AppConfig = loadConfig();

export const logger: Logger = {
  info: (msg: string) => {
    if (['info', 'debug'].includes(config.logLevel)) {
      console.log(`[INFO] ${msg}`);
    }
  },
  error: (msg: string, err?: unknown) => {
    console.error(`[ERROR] ${msg}`, err);
  },
};
