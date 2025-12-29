import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { PasteProvider } from './PasteContext'
import { Toaster } from 'react-hot-toast';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <PasteProvider>
      <App />
      <Toaster />
    </PasteProvider>
  </StrictMode>
)
