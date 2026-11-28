import { defineConfig, mergeConfig } from "vitest/config"
import viteConfig from "./vite.config.mts"

// Reuses the app's Vite config (React plugin, "@" alias) for unit and component tests.
// End-to-end tests live in e2e/ and run with Playwright instead (npm run test:e2e).
export default mergeConfig(
    viteConfig,
    defineConfig({
        test: {
            environment: "jsdom",
            setupFiles: ["./src/test/setup.ts"],
            include: ["src/**/*.test.{ts,tsx}"],
            css: false,
            testTimeout: 20000,
        },
    }),
)
