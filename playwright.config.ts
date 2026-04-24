import 'dotenv/config';
import { defineConfig } from '@playwright/test';

export default defineConfig({
  reporter: [
    ['list'], // muestra resultados en consola
    [
      'playwright-qase-reporter',
      {
        mode: 'testops',
        testops: {
          api: {
            token: process.env.QASE_API_TOKEN, // tu token de API
          },
          project: 'PRUEBASPLA', // ej: "MYAPP"
          run: {
            title: 'Compras con Playwright',
            complete: true,
          },
        },
      },
    ],
  ],
});