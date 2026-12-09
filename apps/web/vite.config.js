import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import validators from '../api/utils/heroValidators.js';

const apiProxy = { '/api': 'http://127.0.0.1:3001' };

export default defineConfig({
  plugins: [react()],
  define: {
    __HERO_OPTIONS__: JSON.stringify({
      nome: validators.NOMES_VALIDOS,
      habilidade: validators.HABILIDADES_VALIDAS,
      categoria: validators.CATEGORIAS_VALIDAS,
      origem: validators.ORIGENS_VALIDAS,
    }),
  },
  server: { proxy: apiProxy },
  preview: { proxy: apiProxy },
});
