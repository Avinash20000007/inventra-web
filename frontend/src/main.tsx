import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { PasswordAuthProvider } from './contexts/PasswordAuthContext'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <PasswordAuthProvider>
      <App />
    </PasswordAuthProvider>
  </StrictMode>,
)
