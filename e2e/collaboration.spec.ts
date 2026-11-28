import { expect, test } from "@playwright/test"
import { joinRoom, openPanel, twoUsersInRoom, uniqueRoomId } from "./helpers"

test.describe("joining", () => {
    test("rejects a username shorter than 3 characters", async ({ page }) => {
        await page.goto("/")
        await page.getByPlaceholder("Room Id").fill(uniqueRoomId())
        await page.getByPlaceholder("Username").fill("ab")
        await page.getByRole("button", { name: "Join" }).click()

        await expect(page.getByText("Username must be at least 3 characters long")).toBeVisible()
        await expect(page).toHaveURL(/\/$/)
    })

    test("generates a room id", async ({ page }) => {
        await page.goto("/")
        await page.getByRole("button", { name: "Generate Unique Room Id" }).click()

        await expect(page.getByPlaceholder("Room Id")).not.toHaveValue("")
    })

    test("opens the editor with the starter file", async ({ page }) => {
        await joinRoom(page, uniqueRoomId(), "alice")

        await expect(page.getByText("index.js").first()).toBeVisible()
        await expect(page.locator(".cm-content")).toContainText("sayHi")
    })

    test("rejects a username already in the room", async ({ browser }) => {
        const roomId = uniqueRoomId()
        const first = await (await browser.newContext()).newPage()
        await joinRoom(first, roomId, "alice")

        const second = await (await browser.newContext()).newPage()
        await second.goto("/")
        await second.getByPlaceholder("Room Id").fill(roomId)
        await second.getByPlaceholder("Username").fill("alice")
        await second.getByRole("button", { name: "Join" }).click()

        await expect(second.getByText(/username.*(exists|taken)/i)).toBeVisible()
        await expect(second).not.toHaveURL(/\/editor\//)
    })
})

test.describe("two users in one room", () => {
    test("see each other in the users panel", async ({ browser }) => {
        const room = await twoUsersInRoom(browser)
        try {
            await openPanel(room.alice, "CLIENTS")
            await expect(room.alice.getByText("bob", { exact: true })).toBeVisible()
            await expect(room.alice.getByText("alice", { exact: true })).toBeVisible()
        } finally {
            await room.close()
        }
    })

    test("see each other's code edits", async ({ browser }) => {
        const room = await twoUsersInRoom(browser)
        try {
            const editor = room.alice.locator(".cm-content")
            await editor.click()
            await room.alice.keyboard.press("Control+End")
            await room.alice.keyboard.type("\n// hello from alice")

            await expect(room.bob.locator(".cm-content")).toContainText("// hello from alice")
        } finally {
            await room.close()
        }
    })

    test("can chat", async ({ browser }) => {
        const room = await twoUsersInRoom(browser)
        try {
            await openPanel(room.alice, "CHATS")
            await room.alice.getByRole("textbox", { name: "Message" }).fill("hi bob")
            await room.alice.getByRole("button", { name: "Send message" }).click()

            await expect(room.alice.getByText("You", { exact: true })).toBeVisible()

            await openPanel(room.bob, "CHATS")
            await expect(room.bob.getByText("hi bob")).toBeVisible()
            await expect(room.bob.getByText("alice", { exact: true })).toBeVisible()
        } finally {
            await room.close()
        }
    })

    test("are told when the other person leaves", async ({ browser }) => {
        const room = await twoUsersInRoom(browser)
        try {
            await openPanel(room.alice, "CLIENTS")
            await expect(room.alice.getByText("bob", { exact: true })).toBeVisible()

            await room.bob.close()

            await expect(room.alice.getByText("bob", { exact: true })).toHaveCount(0)
        } finally {
            await room.close()
        }
    })
})
