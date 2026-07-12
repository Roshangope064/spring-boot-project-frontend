import { SignupForm } from "@/components/ui/signup-form"
import { Navbar } from "@/components/ui/navbar"

function SignupPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="w-full flex justify-end p-4 pr-10 border-b">
        <Navbar />
      </header>
      <main className="flex-1 flex flex-col items-center justify-center gap-4 p-4">
        <h2 className="scroll-m-20 border-b pb-2 text-3xl font-semibold tracking-tight first:mt-0">
          Let's grow together.
        </h2>
        <SignupForm className="w-full max-w-md" />
      </main>
    </div>
  )
}

export default SignupPage