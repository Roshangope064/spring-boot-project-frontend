import { LoginForm } from "@/components/ui/login-form"
import { Navbar } from "@/components/ui/navbar"

function LoginPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="w-full flex justify-end p-4 pr-10 border-b">
        <Navbar />
      </header>
      <main className="flex-1 flex flex-col items-center justify-center gap-4 p-4">
        <h1 className="scroll-m-20 border-b pb-2 text-3xl font-semibold tracking-tight first:mt-0">
         Get Started!
        </h1>
        <LoginForm />
      </main>
    </div>
  )
}

export default LoginPage