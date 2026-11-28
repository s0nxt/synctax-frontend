import { ChangeEvent } from "react"
import { PiCaretDownBold } from "react-icons/pi"

interface SelectProps {
    onChange: (e: ChangeEvent<HTMLSelectElement>) => void
    value: string
    options: string[]
    title: string
}

function Select({ onChange, value, options, title }: SelectProps) {
    const id = `select-${title.toLowerCase().replace(/\s+/g, "-")}`
    return (
        <div className="relative w-full">
            <label className="mb-1 block text-sm text-gray-300" htmlFor={id}>
                {title}
            </label>
            <select
                id={id}
                className="w-full rounded-md border border-transparent bg-darkHover px-4 py-2 pr-10 text-white outline-none focus:border-primary"
                value={value}
                onChange={onChange}
            >
                {[...options].sort().map((option) => {
                    const value = option
                    const name =
                        option.charAt(0).toUpperCase() + option.slice(1)

                    return (
                        <option key={name} value={value}>
                            {name}
                        </option>
                    )
                })}
            </select>
            <PiCaretDownBold
                size={16}
                className="pointer-events-none absolute bottom-3 right-4 z-10 text-white"
            />
        </div>
    )
}

export default Select
