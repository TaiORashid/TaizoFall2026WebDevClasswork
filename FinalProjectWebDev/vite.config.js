import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Sends /api requests from the React site to the Express server on port 3000
export default defineConfig({
    plugins: [react(), tailwindcss()],
    server: { proxy: { '/api': 'http://localhost:3000' } }
});
