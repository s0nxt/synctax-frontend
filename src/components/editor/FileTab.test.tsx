import { FileSystemItem } from "@/types/file"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { beforeEach, describe, expect, it, vi } from "vitest"
import FileTab from "./FileTab"

const files: FileSystemItem[] = [
    { id: "a", name: "a.js", type: "file", content: "// a" },
    { id: "b", name: "b.py", type: "file", content: "# b" },
]

const fs = {
    openFiles: files,
    activeFile: files[0] as FileSystemItem | null,
    closeFile: vi.fn(),
    setActiveFile: vi.fn(),
    updateFileContent: vi.fn(),
}
const setLanguage = vi.fn()

vi.mock("@/context/FileContext", () => ({ useFileSystem: () => fs }))
vi.mock("@/context/SettingContext", () => ({ useSettings: () => ({ setLanguage }) }))
// Iconify would try to download icon data over the network
vi.mock("@iconify/react", () => ({ Icon: () => null }))

describe("FileTab", () => {
    beforeEach(() => {
        vi.clearAllMocks()
        fs.activeFile = files[0]
    })

    it("shows a tab with a close button for each open file", () => {
        render(<FileTab />)

        expect(screen.getByText("a.js")).toBeInTheDocument()
        expect(screen.getByText("b.py")).toBeInTheDocument()
        expect(screen.getByRole("button", { name: "Close a.js" })).toBeInTheDocument()
        expect(screen.getByRole("button", { name: "Close b.py" })).toBeInTheDocument()
    })

    it("switches to a tab when clicked, saving the current file first", async () => {
        render(<FileTab />)

        await userEvent.click(screen.getByText("b.py"))

        expect(fs.updateFileContent).toHaveBeenCalledWith("a", "// a")
        expect(fs.setActiveFile).toHaveBeenCalledWith(files[1])
    })

    it("does nothing when the active tab is clicked", async () => {
        render(<FileTab />)

        await userEvent.click(screen.getByText("a.js"))

        expect(fs.setActiveFile).not.toHaveBeenCalled()
    })

    // Regression: the close click used to bubble to the tab and re-activate the closed file
    it("closes an inactive tab without activating it", async () => {
        render(<FileTab />)

        await userEvent.click(screen.getByRole("button", { name: "Close b.py" }))

        expect(fs.closeFile).toHaveBeenCalledWith("b")
        expect(fs.setActiveFile).not.toHaveBeenCalled()
    })

    it("sets the editor language from the active file's extension", () => {
        fs.activeFile = files[1]
        render(<FileTab />)

        expect(setLanguage).toHaveBeenCalledWith("python")
    })
})
