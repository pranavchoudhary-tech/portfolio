import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'

// self-hosted fonts, no Google Fonts request
import '@fontsource-variable/schibsted-grotesk'
// only the latin italic is needed (~25 KB)
import '@fontsource/instrument-serif/latin-400-italic.css'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
