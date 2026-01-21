import { registerAs } from '@nestjs/config';

export default registerAs('app', () => ({
  port: parseInt(process.env.PORT ?? '3000', 10),
  authToken: process.env.APP_AUTH_TOKEN ?? 'internal-token',
}));
