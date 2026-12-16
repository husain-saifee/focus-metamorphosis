import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, ".", "VITE_");
  return {
    plugins: [react()],
    root: ".",
    define: {
      __APP_ENV__: JSON.stringify(env),
    },
    build: {
      outDir: "dist",
    },
    server: {
      port: 5173,
    },
  };
});
