const { defineConfig, devices } = require("@playwright/test");

module.exports = defineConfig({
    testDir: "./tests",
    outputDir: "./test-results",

    // Deterministic execution is easier to review during redesign work.
    fullyParallel: false,
    workers: 1,

    timeout: 30_000,

    expect: {
        timeout: 5_000
    },

    reporter: [
        ["list"],
        [
            "html",
            {
                outputFolder: "playwright-report",
                open: "never"
            }
        ]
    ],

    use: {
        baseURL: "http://127.0.0.1:4173",

        // Preserve diagnostic information only when a test fails.
        trace: "retain-on-failure",
        screenshot: "only-on-failure",
        video: "off"
    },

    webServer: {
        command: "npm run preview",
        url: "http://127.0.0.1:4173",
        reuseExistingServer: !process.env.CI,
        timeout: 15_000,
        stdout: "pipe",
        stderr: "pipe"
    },

    projects: [
        {
            name: "chromium",
            use: {
                ...devices["Desktop Chrome"]
            }
        }
    ]
});