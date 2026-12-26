import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig(({mode}) => {
  const env = loadEnv(mode, process.cwd(), '');
  
  return {
    plugins: [
      react(),
      tailwindcss(),
    ],
    server: {
      proxy: {
        '/api': {
          target: 'https://api.api-ninjas.com',
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/api/, '/v2'),
          headers: { 'X-Api-Key': env.API_NINJAS_KEY },
        },
      },
    },
  }
});
