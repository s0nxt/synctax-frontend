import { BACKEND_URL } from "@/config"
import axios from "axios"

/**
 * Ask the server's Copilot endpoint to generate code.
 * The server holds the Gemini API key, so it never ships in the browser bundle.
 */
export async function generateCode(prompt: string): Promise<string> {
    const { data } = await axios.post<{ text: string }>(
        `${BACKEND_URL}/api/copilot`,
        { prompt },
    )
    return data.text
}
