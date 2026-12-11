import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// shortcut: sem proxy do Vite para a API, porque o tenant resolve por
// subdomínio (<slug>.localhost) e proxy no mesmo host quebraria isso;
// o front chama a API pelo VITE_API_URL absoluto.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    host: true,
  },
});
