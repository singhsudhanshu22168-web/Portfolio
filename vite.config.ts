import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath, URL } from "node:url";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
  build: {
    chunkSizeWarningLimit: 600,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("node_modules/react/") || id.includes("node_modules/react-dom/")) {
            return "react-vendor";
          }
          if (id.includes("node_modules/framer-motion") || id.includes("node_modules/motion") || id.includes("node_modules/lenis")) {
            return "motion-vendor";
          }
          if (id.includes("node_modules/@phosphor-icons") || id.includes("node_modules/lucide-react")) {
            return "icons-vendor";
          }
          if (id.includes("node_modules/radix-ui") || id.includes("node_modules/cmdk")) {
            return "ui-vendor";
          }
        },
      },
    },
  },
});
