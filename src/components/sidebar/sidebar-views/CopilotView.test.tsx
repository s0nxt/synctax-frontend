import { FileSystemItem } from "@/types/file"
import { SocketEvent } from "@/types/socket"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { beforeEach, describe, expect, it, vi } from "vitest"
import CopilotView from "./CopilotView"

const copilot = {
    output: "",
    isRunning: false,
    generateCode: vi.fn(),
    setInput: vi.fn(),
}
const fs = {
    activeFile: null as FileSystemItem | null,
    updateFileContent: vi.fn(),
    setActiveFile: vi.fn(),
}
const socket = { emit: vi.fn() }

vi.mock("@/context/CopilotContext", () => ({ useCopilot: () => copilot }))
vi.mock("@/context/FileContext", () => ({ useFileSystem: () => fs }))
vi.mock("@/context/SocketContext", () => ({ useSocket: () => ({ socket }) }))

const OUTPUT = "Run `npm test` first.\n\n```js\nconsole.log('hi')\n```"

describe("CopilotView", () => {
    beforeEach(() => {
        vi.clearAllMocks()
        copilot.output = ""
        copilot.isRunning = false
        fs.activeFile = null
    })

    it("sends the prompt and generates on click", async () => {
        render(<CopilotView />)

        await userEvent.type(screen.getByPlaceholderText("What code do you want to generate?"), "a")
        await userEvent.click(screen.getByRole("button", { name: "Generate Code" }))

        expect(copilot.setInput).toHaveBeenCalledWith("a")
        expect(copilot.generateCode).toHaveBeenCalled()
    })

    it("disables the button while generating", () => {
        copilot.isRunning = true
        render(<CopilotView />)

        expect(screen.getByRole("button", { name: "Generating..." })).toBeDisabled()
    })

    // Regression: react-markdown v10 dropped the `inline` prop, so inline code became blocks
    it("renders inline code inline and fenced code as a block", () => {
        copilot.output = OUTPUT
        const { container } = render(<CopilotView />)

        const inline = screen.getByText("npm test")
        expect(inline.tagName).toBe("CODE")
        expect(inline.closest("pre")).toBeNull()

        // Syntax highlighting splits the block into token spans, so check the block's text
        const blocks = container.querySelectorAll("pre code")
        expect(blocks).toHaveLength(1)
        expect(blocks[0].textContent).toBe("console.log('hi')")
    })

    it("only shows output actions once there is output", () => {
        render(<CopilotView />)

        expect(screen.queryByRole("button", { name: "Copy output" })).not.toBeInTheDocument()
    })

    it("disables paste and replace when no file is open", () => {
        copilot.output = OUTPUT
        render(<CopilotView />)

        expect(screen.getByRole("button", { name: "Paste code in file" })).toBeDisabled()
        expect(screen.getByRole("button", { name: "Replace code in file" })).toBeDisabled()
    })

    it("appends the generated code (without fences) to the open file and syncs it", async () => {
        copilot.output = OUTPUT
        fs.activeFile = { id: "f1", name: "a.js", type: "file", content: "// existing" }
        render(<CopilotView />)

        await userEvent.click(screen.getByRole("button", { name: "Paste code in file" }))

        const expected = "// existing\nRun `npm test` first.\n\nconsole.log('hi')"
        expect(fs.updateFileContent).toHaveBeenCalledWith("f1", expected)
        expect(socket.emit).toHaveBeenCalledWith(SocketEvent.FILE_UPDATED, {
            fileId: "f1",
            newContent: expected,
        })
    })
})
