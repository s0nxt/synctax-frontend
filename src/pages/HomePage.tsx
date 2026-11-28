import illustration from "@/assets/illustration.svg"
import FormComponent from "@/components/forms/FormComponent"
function HomePage() {
    return (
        <div className="flex min-h-screen w-full items-center justify-center px-4">
            <div className="my-12 flex w-full max-w-6xl flex-col items-center justify-center gap-8 sm:flex-row sm:gap-12">
                <div className="flex w-full min-w-0 animate-up-down justify-center sm:w-1/2">
                    <img
                        src={illustration}
                        alt="Code Sync Illustration"
                        className="w-[220px] max-w-full sm:w-[420px]"
                    />
                </div>
                <div className="flex w-full min-w-0 items-center justify-center sm:w-1/2">
                    <FormComponent />
                </div>
            </div>
        </div>
    )
}

export default HomePage
