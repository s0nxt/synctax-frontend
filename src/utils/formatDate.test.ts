import { describe, expect, it } from "vitest"
import { formatDate } from "./formatDate"

// Build timestamps from local time so the tests pass in any timezone
const at = (hours: number, minutes: number) =>
    new Date(2024, 0, 15, hours, minutes).toISOString()

describe("formatDate", () => {
    it.each([
        [at(0, 5), "12:05 AM"], // midnight shows as 12, not 0
        [at(9, 30), "9:30 AM"],
        [at(12, 0), "12:00 PM"], // noon is PM
        [at(13, 7), "1:07 PM"], // minutes are zero-padded
        [at(23, 59), "11:59 PM"],
    ])("formats %s as %s", (timestamp, expected) => {
        expect(formatDate(timestamp)).toBe(expected)
    })
})
