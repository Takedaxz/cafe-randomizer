
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import { CafeProvider } from './context/CafeContext.jsx'
import { ToastProvider } from './components/Toast.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <ToastProvider>
        <CafeProvider>
          <App />
        </CafeProvider>
      </ToastProvider>
    </BrowserRouter>
  </StrictMode>,
)
