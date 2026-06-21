import { defineConfig } from "cypress";
import type { ViteDevServer } from "vite";

let viteServer: ViteDevServer | null = null;

export default defineConfig({
  e2e: {
    async setupNodeEvents(on, config) {
      // Start Vite dev server once and grab whichever port it picks
      if (!viteServer) {
        const { createServer } = await import('vite');
        viteServer = await createServer();
        await viteServer.listen();
        viteServer.printUrls();
      }

      const address = viteServer.httpServer?.address();
      const port = typeof address === 'object' && address ? address.port : 5173;
      config.baseUrl = `http://localhost:${port}`;

      // Shut down the Vite server when Cypress finishes a headless run
      on('after:run', async () => {
        await viteServer?.close();
        viteServer = null;
      });

      return config;
    },
  },
});
