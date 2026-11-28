import { expect, Page, test } from "@playwright/test"

/** True when the page is wider than the viewport (content cut off / sideways scrolling). */
const overflowsHorizontally = (page: Page) =>
    page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)

// Runs in both the "desktop" and "mobile" (390px) projects
test.describe("home page layout", () => {
    test("fits the screen without sideways scrolling", async ({ page }) => {
        await page.goto("/")
        await expect(page.getByRole("button", { name: "Join" })).toBeVisible()

        expect(await overflowsHorizontally(page)).toBe(false)
    })

    test("keeps the form fully on screen", async ({ page }) => {
        await page.goto("/")
        const viewport = page.viewportSize()!

        for (const control of [
            page.getByPlaceholder("Room Id"),
            page.getByPlaceholder("Username"),
            page.getByRole("button", { name: "Join" }),
        ]) {
            const box = (await control.boundingBox())!
            expect(box.x).toBeGreaterThanOrEqual(0)
            expect(box.x + box.width).toBeLessThanOrEqual(viewport.width)
        }
    })

    test("shows the Synctax name", async ({ page }) => {
        await page.goto("/")

        await expect(page.getByRole("heading", { name: "Synctax" })).toBeVisible()
        await expect(page).toHaveTitle(/Synctax/)
    })
})
