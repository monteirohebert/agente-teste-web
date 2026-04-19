require('dotenv').config();

module.exports = {
  browser: {
    headless: process.env.HEADLESS === 'true',
    slowMo: parseInt(process.env.SLOWMO, 10) || 500,
  },
  screenshot: {
    path: './screenshots',
    fullPage: true,
  },
  ia: {
    apiKey: process.env.OPENAI_API_KEY || '',
    modelo: process.env.IA_MODELO || 'gpt-4',
  },
  timeout: 30000,
  baseUrl: process.env.BASE_URL || 'https://example.com',
  logs: {
    path: './logs',
    enabled: true,
  },
};
