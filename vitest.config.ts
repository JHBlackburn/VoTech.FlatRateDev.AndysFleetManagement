import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    css: true,
    environment: "jsdom",
    exclude: ["node_modules/**", "dist/**", "tests/**"],
    globals: true,
    setupFiles: "./src/test/setup.ts"
  }
});
