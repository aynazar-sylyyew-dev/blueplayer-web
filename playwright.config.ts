import { defineConfig, devices } from '@playwright/test'

const PORT = 4173
const URL = `http://localhost:${PORT}/blueplayer-web/`

export default defineConfig({
    testDir: 'tests',
    forbidOnly: !!process.env.CI,
    retries: process.env.CI ? 1 : 0,
    reporter: [['list']],
    use: {
        baseURL: URL,
        trace: 'retain-on-failure',
    },
    projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
    webServer: {
        command: `npm run build && npx vite preview --port ${PORT} --strictPort`,
        url: URL,
        reuseExistingServer: !process.env.CI,
        timeout: 120_000,
    },
})