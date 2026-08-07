const { test, expect } = require("@playwright/test");
const fs = require("node:fs");
const path = require("node:path");

const repositoryRoot = path.resolve(__dirname, "..");
const outputDirectory = path.join(
    repositoryRoot,
    "docs",
    "site-redesign",
    "baseline"
);

const layouts = [
    {
        name: "desktop",
        width: 1440,
        height: 1100
    },
    {
        name: "tablet",
        width: 1024,
        height: 1000
    },
    {
        name: "mobile",
        width: 390,
        height: 844
    }
];

fs.mkdirSync(outputDirectory, { recursive: true });

test.describe("Current portfolio baseline", () => {
    for (const layout of layouts) {
        test(`homepage — ${layout.name}`, async ({ page }) => {
            const consoleErrors = [];
            const pageErrors = [];
            const failedRequests = [];

            page.on("console", message => {
                if (message.type() === "error") {
                    consoleErrors.push(message.text());
                }
            });

            page.on("pageerror", error => {
                pageErrors.push(error.message);
            });

            page.on("requestfailed", request => {
                failedRequests.push({
                    method: request.method(),
                    url: request.url(),
                    error: request.failure()?.errorText ?? "Unknown request failure"
                });
            });

            await page.setViewportSize({
                width: layout.width,
                height: layout.height
            });

            const response = await page.goto("/", {
                waitUntil: "domcontentloaded"
            });

            expect(response, "The homepage did not return a response").not.toBeNull();
            expect(response.ok(), `Homepage returned ${response.status()}`).toBeTruthy();

            await expect(page).toHaveTitle(/Vienzent/i);

            // Wait for web fonts when the browser supports document.fonts.
            await page.evaluate(async () => {
                if (document.fonts?.ready) {
                    await document.fonts.ready;
                }
            });

            // Stabilize screenshots by disabling motion and caret blinking.
            await page.addStyleTag({
                content: `
          *,
          *::before,
          *::after {
            animation-duration: 0s !important;
            animation-delay: 0s !important;
            transition-duration: 0s !important;
            transition-delay: 0s !important;
            caret-color: transparent !important;
          }

          html {
            scroll-behavior: auto !important;
          }
        `
            });

            const dimensions = await page.evaluate(() => ({
                documentScrollWidth: document.documentElement.scrollWidth,
                documentClientWidth: document.documentElement.clientWidth,
                bodyScrollWidth: document.body?.scrollWidth ?? 0
            }));

            expect(
                dimensions.documentScrollWidth,
                `Horizontal overflow at ${layout.width}px`
            ).toBeLessThanOrEqual(dimensions.documentClientWidth + 1);

            const screenshotPath = path.join(
                outputDirectory,
                `home-${layout.name}.png`
            );

            await page.screenshot({
                path: screenshotPath,
                fullPage: true,
                animations: "disabled"
            });

            const auditPath = path.join(
                outputDirectory,
                `home-${layout.name}-audit.json`
            );

            fs.writeFileSync(
                auditPath,
                JSON.stringify(
                    {
                        viewport: {
                            width: layout.width,
                            height: layout.height
                        },
                        pageTitle: await page.title(),
                        finalUrl: page.url(),
                        dimensions,
                        consoleErrors,
                        pageErrors,
                        failedRequests
                    },
                    null,
                    2
                )
            );

            expect(
                pageErrors,
                `Uncaught JavaScript errors:\n${pageErrors.join("\n")}`
            ).toEqual([]);
        });
    }
});