import { defineConfig, devices } from "@playwright/test"

/**
 * End-to-end tests: the real backend + real frontend, driven in a browser.
 *
 * The backend repo is expected next to this one (../server). Point SYNCTAX_SERVER_DIR
 * elsewhere if it lives somewhere else. Tests use their own ports (3100 / 5174) so they
 * don't clash with dev servers you already have running on 3000 / 5173.
 */
const SERVER_DIR = process.env.SYNCTAX_SERVER_DIR ?? "../server"
const BACKEND_PORT = 3100
const FRONTEND_PORT = 5174
const BACKEND_URL = `http://localhost:${BACKEND_PORT}`
const FRONTEND_URL = `http://localhost:${FRONTEND_PORT}`

export default defineConfig({
    testDir: "./e2e",
    // Real servers and two browsers per test; give slow machines room
    timeout: 90_000,
    expect: { timeout: 15_000 },
    fullyParallel: false,
    workers: 1,
    retries: process.env.CI ? 1 : 0,
    reporter: [["list"], ["html", { open: "never" }]],
    use: {
        baseURL: FRONTEND_URL,
        // Use the locally installed Microsoft Edge; switch to "chromium" after
        // `npx playwright install chromium` (e.g. on CI or non-Windows machines)
        channel: process.env.PLAYWRIGHT_CHANNEL ?? "msedge",
        trace: "retain-on-failure",
        screenshot: "only-on-failure",
    },
    projects: [
        { name: "desktop", use: { ...devices["Desktop Chrome"], channel: process.env.PLAYWRIGHT_CHANNEL ?? "msedge" } },
        {
            name: "mobile",
            use: {
                viewport: { width: 390, height: 844 },
                isMobile: true,
                hasTouch: true,
                channel: process.env.PLAYWRIGHT_CHANNEL ?? "msedge",
            },
            // Only the layout checks are meaningful at phone size
            testMatch: /layout\.spec\.ts/,
        },
    ],
    webServer: [
        {
            command: "npx ts-node src/index.ts",
            cwd: SERVER_DIR,
            url: BACKEND_URL,
            env: { PORT: String(BACKEND_PORT) },
            reuseExistingServer: false,
            timeout: 180_000,
        },
        {
            command: `npx vite --port ${FRONTEND_PORT} --strictPort --open false`,
            url: FRONTEND_URL,
            env: { VITE_BACKEND_URL: BACKEND_URL },
            reuseExistingServer: false,
            timeout: 300_000,
        },
    ],
})
