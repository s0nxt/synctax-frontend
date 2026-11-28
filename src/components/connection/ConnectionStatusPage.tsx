import { useNavigate } from "react-router-dom"

function ConnectionStatusPage() {
    return (
        <div className="flex h-screen min-h-screen flex-col items-center justify-center gap-6 px-4 text-center">
            <ConnectionError />
        </div>
    )
}

const ConnectionError = () => {
    const navigate = useNavigate()
    const reloadPage = () => {
        window.location.reload()
    }

    const gotoHomePage = () => {
        navigate("/")
    }

    return (
        <>
            <span className="whitespace-break-spaces text-lg font-medium text-slate-300">
                Couldn't connect to the server. Check your connection and try again.
            </span>
            <div className="flex flex-wrap justify-center gap-4">
                <button
                    className="rounded-md bg-primary px-8 py-2 font-bold text-black transition-opacity hover:opacity-90"
                    onClick={reloadPage}
                >
                    Try Again
                </button>
                <button
                    className="rounded-md border border-primary px-8 py-2 font-bold text-primary transition-colors hover:bg-primary/10"
                    onClick={gotoHomePage}
                >
                    Go to HomePage
                </button>
            </div>
        </>
    )
}

export default ConnectionStatusPage
