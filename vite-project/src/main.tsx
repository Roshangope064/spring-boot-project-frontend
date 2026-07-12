import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css'
import App from './App.tsx'
import LoginPage from './pages/login-page.tsx'
import SignupPage from './pages/signup-page.tsx'
import { Toaster } from '@/components/ui/sonner'
import { ThemeProvider } from '@/components/ui/theme-provider'
import { AnimatedBackground } from "@/components/ui/animated-background.tsx"


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <BrowserRouter>
        <AnimatedBackground />
        <Routes>
          <Route path="/" element={<App />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
        </Routes>
        <Toaster
          position="top-center"
          richColors
          toastOptions={{
            classNames: {
              error: "bg-destructive text-destructive-foreground border-destructive",
              success: "bg-primary text-primary-foreground border-primary",
            },
          }}
        />
      </BrowserRouter>
    </ThemeProvider>
  </StrictMode>,
)