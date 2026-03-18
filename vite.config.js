import { defineConfig } from "vite";
import frontendConfig from "./frontend/vite.config.js";

export default defineConfig({
  ...frontendConfig,
  root: "frontend",
  build: {
    ...(frontendConfig.build ?? {}),
    outDir: "../dist",
    emptyOutDir: true,
  },
});
