import { describe, expect, it } from "vitest"
import { SocketEvent } from "./socket"

/**
 * The server repo keeps its own copy of SocketEvent (server/src/types/socket.ts) and has
 * this exact test. If an event is added or renamed, update BOTH copies and BOTH tests —
 * otherwise the client and server silently stop understanding each other.
 */
const EXPECTED_EVENTS = {
    JOIN_REQUEST: "join-request",
    JOIN_ACCEPTED: "join-accepted",
    USER_JOINED: "user-joined",
    USER_DISCONNECTED: "user-disconnected",
    SYNC_FILE_STRUCTURE: "sync-file-structure",
    DIRECTORY_CREATED: "directory-created",
    DIRECTORY_UPDATED: "directory-updated",
    DIRECTORY_RENAMED: "directory-renamed",
    DIRECTORY_DELETED: "directory-deleted",
    FILE_CREATED: "file-created",
    FILE_UPDATED: "file-updated",
    FILE_RENAMED: "file-renamed",
    FILE_DELETED: "file-deleted",
    USER_OFFLINE: "offline",
    USER_ONLINE: "online",
    SEND_MESSAGE: "send-message",
    RECEIVE_MESSAGE: "receive-message",
    TYPING_START: "typing-start",
    TYPING_PAUSE: "typing-pause",
    CURSOR_MOVE: "cursor-move",
    USERNAME_EXISTS: "username-exists",
    REQUEST_DRAWING: "request-drawing",
    SYNC_DRAWING: "sync-drawing",
    DRAWING_UPDATE: "drawing-update",
}

describe("SocketEvent contract", () => {
    it("matches the event names the server expects", () => {
        expect({ ...SocketEvent }).toEqual(EXPECTED_EVENTS)
    })
})
