/** Where the Code Sync server runs. Used for both the socket connection and HTTP API calls. */
export const BACKEND_URL =
    import.meta.env.VITE_BACKEND_URL || "http://localhost:3000"
