import { describe, expect, it } from "vitest"
import { getIconClassName } from "./getIconClassName"

describe("getIconClassName", () => {
    it("maps known extensions to their VS Code icon", () => {
        // e.g. "vscode-icons:file-type-light-js" — the exact variant depends on the icon set
        expect(getIconClassName("index.js")).toMatch(/^vscode-icons:file-type-(light-)?js$/)
        expect(getIconClassName("main.py")).toMatch(/^vscode-icons:file-type-python$/)
    })

    it("uses hyphens instead of underscores (Iconify naming)", () => {
        expect(getIconClassName("index.js")).not.toContain("_")
    })

    it("falls back to the default file icon for unknown types", () => {
        expect(getIconClassName("notes.unknownext")).toBe("vscode-icons:default-file")
    })
})
