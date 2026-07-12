import { Navbar } from "@/components/ui/navbar"
import { TodoHomepage } from "../src/pages/todolisthome-page"
import { IntroAnimation } from "@/components/ui/intro-animation"

function App() {
  return (
    <>
     <IntroAnimation holdDuration={5000}/>
      <div className="relative z-10 min-h-screen flex flex-col bg-transparent">
        <header className="w-full flex justify-end p-4 pr-10 border-b bg-transparent">
          <Navbar />
        </header>
        <main className="flex-1 flex items-center justify-center">
          <TodoHomepage />
        </main>
      </div>
    </>
  )
}

export default App