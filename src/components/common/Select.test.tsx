import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"
import Select from "./Select"

describe("Select", () => {
    it("is labelled by its title", () => {
        render(<Select title="Theme" value="dracula" options={["dracula"]} onChange={() => {}} />)

        expect(screen.getByLabelText("Theme")).toHaveValue("dracula")
    })

    it("lists options alphabetically with capitalised names", () => {
        render(
            <Select
                title="Theme"
                value="dracula"
                options={["monokai", "dracula", "github"]}
                onChange={() => {}}
            />,
        )

        const labels = screen.getAllByRole("option").map((o) => o.textContent)
        expect(labels).toEqual(["Dracula", "Github", "Monokai"])
    })

    // Regression: options.sort() used to reorder the caller's array (e.g. CodeMirror's langNames)
    it("does not reorder the options array it was given", () => {
        const options = ["monokai", "dracula", "github"]

        render(<Select title="Theme" value="dracula" options={options} onChange={() => {}} />)

        expect(options).toEqual(["monokai", "dracula", "github"])
    })

    it("reports the chosen value", async () => {
        // Read the value during the event: React resets a controlled <select> right after
        const chosen: string[] = []
        const onChange = vi.fn((e) => chosen.push(e.target.value))
        render(
            <Select title="Theme" value="dracula" options={["dracula", "github"]} onChange={onChange} />,
        )

        await userEvent.selectOptions(screen.getByLabelText("Theme"), "github")

        expect(onChange).toHaveBeenCalledTimes(1)
        expect(chosen).toEqual(["github"])
    })
})
