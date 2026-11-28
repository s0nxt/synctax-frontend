import { FileSystemItem } from "@/types/file"
import { describe, expect, it } from "vitest"
import {
    findParentDirectory,
    getFileById,
    initialFileStructure,
    isFileExist,
    sortFileSystemItem,
} from "./file"

const file = (id: string, name: string): FileSystemItem => ({
    id,
    name,
    type: "file",
    content: "",
})
const dir = (id: string, name: string, children: FileSystemItem[] = []): FileSystemItem => ({
    id,
    name,
    type: "directory",
    children,
})

// root
// ├─ src/
// │  └─ app.ts
// └─ index.js
const tree = () =>
    dir("root", "root", [dir("src", "src", [file("app", "app.ts")]), file("index", "index.js")])

describe("initialFileStructure", () => {
    it("starts with a single index.js containing sample code", () => {
        expect(initialFileStructure.type).toBe("directory")
        expect(initialFileStructure.children).toHaveLength(1)
        expect(initialFileStructure.children?.[0]).toMatchObject({
            type: "file",
            name: "index.js",
        })
        expect(initialFileStructure.children?.[0].content).toContain("sayHi")
    })
})

describe("findParentDirectory", () => {
    it("finds a nested directory by id", () => {
        expect(findParentDirectory(tree(), "src")?.name).toBe("src")
    })

    it("returns the root itself when asked for it", () => {
        expect(findParentDirectory(tree(), "root")?.name).toBe("root")
    })

    it("does not return files, even if the id matches", () => {
        expect(findParentDirectory(tree(), "app")).toBeNull()
    })

    it("returns null for an unknown id", () => {
        expect(findParentDirectory(tree(), "missing")).toBeNull()
    })
})

describe("isFileExist", () => {
    it("checks names among direct children only", () => {
        const root = tree()
        expect(isFileExist(root, "index.js")).toBe(true)
        expect(isFileExist(root, "app.ts")).toBe(false) // it's inside src/
        expect(isFileExist(findParentDirectory(root, "src")!, "app.ts")).toBe(true)
    })

    it("is false for a directory with no children array", () => {
        expect(isFileExist({ id: "x", name: "x", type: "directory" }, "a")).toBe(false)
    })
})

describe("getFileById", () => {
    it("finds files and directories at any depth", () => {
        expect(getFileById(tree(), "app")?.name).toBe("app.ts")
        expect(getFileById(tree(), "src")?.name).toBe("src")
    })

    it("returns null for an unknown id", () => {
        expect(getFileById(tree(), "missing")).toBeNull()
    })
})

describe("sortFileSystemItem", () => {
    it("puts directories before files, dot-entries first, each group A-Z", () => {
        const root = dir("root", "root", [
            file("1", "zeta.js"),
            dir("2", "src"),
            file("3", ".env"),
            file("4", "alpha.js"),
            dir("5", ".github"),
            dir("6", "assets"),
        ])

        const names = sortFileSystemItem(root).children!.map((c) => c.name)

        expect(names).toEqual([".github", "assets", "src", ".env", "alpha.js", "zeta.js"])
    })

    it("sorts nested directories too", () => {
        const root = dir("root", "root", [
            dir("src", "src", [file("b", "b.ts"), dir("lib", "lib"), file("a", "a.ts")]),
        ])

        const src = sortFileSystemItem(root).children![0]

        expect(src.children!.map((c) => c.name)).toEqual(["lib", "a.ts", "b.ts"])
    })

    it("leaves a file unchanged", () => {
        const single = file("1", "a.js")
        expect(sortFileSystemItem(single)).toEqual(single)
    })
})
