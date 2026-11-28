import { useAppContext } from "@/context/AppContext"
import { useChatRoom } from "@/context/ChatContext"
import cn from "classnames"
import { SyntheticEvent, useEffect, useRef } from "react"

function ChatList() {
    const {
        messages,
        isNewMessage,
        setIsNewMessage,
        lastScrollHeight,
        setLastScrollHeight,
    } = useChatRoom()
    const { currentUser } = useAppContext()
    const messagesContainerRef = useRef<HTMLDivElement | null>(null)

    const handleScroll = (e: SyntheticEvent) => {
        const container = e.target as HTMLDivElement
        setLastScrollHeight(container.scrollTop)
    }

    // Scroll to bottom when messages change
    useEffect(() => {
        if (!messagesContainerRef.current) return
        messagesContainerRef.current.scrollTop =
            messagesContainerRef.current.scrollHeight
    }, [messages])

    useEffect(() => {
        if (isNewMessage) {
            setIsNewMessage(false)
        }
        if (messagesContainerRef.current)
            messagesContainerRef.current.scrollTop = lastScrollHeight
    }, [isNewMessage, setIsNewMessage, lastScrollHeight])

    return (
        <div
            className="flex-grow overflow-auto rounded-md bg-darkHover p-2"
            ref={messagesContainerRef}
            onScroll={handleScroll}
        >
            {/* Chat messages */}
            {messages.length === 0 && (
                <p className="mt-4 text-center text-sm text-gray-400">
                    No messages yet. Say hi!
                </p>
            )}
            {messages.map((message) => {
                const isOwn = message.username === currentUser.username
                return (
                    <div
                        key={message.id}
                        className={cn(
                            "mb-2 w-fit min-w-[50%] max-w-[85%] break-words rounded-md px-3 py-2",
                            isOwn
                                ? "ml-auto rounded-br-none bg-primary/15"
                                : "rounded-bl-none bg-dark",
                        )}
                    >
                        <div className="flex justify-between gap-3">
                            <span className="truncate text-xs text-primary">
                                {isOwn ? "You" : message.username}
                            </span>
                            <span className="shrink-0 text-xs text-gray-400">
                                {message.timestamp}
                            </span>
                        </div>
                        <p className="whitespace-pre-wrap py-1">{message.message}</p>
                    </div>
                )
            })}
        </div>
    )
}

export default ChatList
