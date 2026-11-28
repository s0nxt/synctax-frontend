import { Browser, expect, Page } from "@playwright/test"

/** A room id no other test will use. */
export const uniqueRoomId = () =>
    `e2e-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`

/** Fill the join form and wait for the editor to load. */
export async function joinRoom(page: Page, roomId: string, username: string) {
    await page.goto("/")
    await page.getByPlaceholder("Room Id").fill(roomId)
    await page.getByPlaceholder("Username").fill(username)
    await page.getByRole("button", { name: "Join" }).click()
    await expect(page).toHaveURL(new RegExp(`/editor/${roomId}$`))
    await expect(page.locator(".cm-content")).toBeVisible()
}

/** Open a sidebar panel by its button (FILES, CHATS, COPILOT, RUN, CLIENTS, SETTINGS). */
export async function openPanel(page: Page, name: string) {
    await page.getByRole("button", { name, exact: true }).click()
}

/** Two users in separate browser contexts (separate sessions), both in the same room. */
export async function twoUsersInRoom(browser: Browser) {
    const roomId = uniqueRoomId()
    const aliceContext = await browser.newContext()
    const bobContext = await browser.newContext()
    const alice = await aliceContext.newPage()
    const bob = await bobContext.newPage()

    await joinRoom(alice, roomId, "alice")
    await joinRoom(bob, roomId, "bob")

    return {
        roomId,
        alice,
        bob,
        close: async () => {
            await aliceContext.close()
            await bobContext.close()
        },
    }
}
