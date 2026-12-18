import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    // The domain engine is pure and framework-free, so a Node environment
    // is all the tests need. UI is verified in a browser, not here.
    environment: "node",
    include: ["src/**/*.test.ts"],
  },
});
