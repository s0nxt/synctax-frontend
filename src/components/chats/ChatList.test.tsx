import { ChatMessage } from "@/types/chat"
import { render, screen, within } from "@testing-library/react"
import { beforeEach, describe, expect, it, vi } from "vitest"
import ChatList from "./ChatList"

const chat = {
    messages: [] as ChatMessage[],
    isNewMessage: false,
    setIsNewMessage: vi.fn(),
    lastScrollHeight: 0,
    setLastScrollHeight: vi.fn(),
}

vi.mock("@/context/ChatContext", () => ({ useChatRoom: () => chat }))
vi.mock("@/context/AppContext", () => ({
    useAppContext: () => ({ currentUser: { username: "alice", roomId: "room-1" } }),
}))

const message = (id: string, username: string, text: string): ChatMessage => ({
    id,
    username,
    message: text,
    timestamp: "10:00 AM",
})

describe("ChatList", () => {
    beforeEach(() => {
        chat.messages = []
    })

    it("shows an empty state when there are no messages", () => {
        render(<ChatList />)

        expect(screen.getByText("No messages yet. Say hi!")).toBeInTheDocument()
    })

    it('labels your own messages "You" and others by username', () => {
        chat.messages = [message("1", "alice", "hello"), message("2", "bob", "hey alice")]

        render(<ChatList />)

        const own = screen.getByText("hello").parentElement!
        const other = screen.getByText("hey alice").parentElement!
        expect(within(own).getByText("You")).toBeInTheDocument()
        expect(within(other).getByText("bob")).toBeInTheDocument()
        expect(screen.queryByText("No messages yet. Say hi!")).not.toBeInTheDocument()
    })

    it("aligns your own messages to the right", () => {
        chat.messages = [message("1", "alice", "mine"), message("2", "bob", "theirs")]

        render(<ChatList />)

        expect(screen.getByText("mine").parentElement).toHaveClass("ml-auto")
        expect(screen.getByText("theirs").parentElement).not.toHaveClass("ml-auto")
    })

    it("keeps line breaks in multi-line messages", () => {
        chat.messages = [message("1", "bob", "line one\nline two")]

        render(<ChatList />)

        const text = screen.getByText(/line one/)
        expect(text.textContent).toBe("line one\nline two")
        expect(text).toHaveClass("whitespace-pre-wrap")
    })
})
