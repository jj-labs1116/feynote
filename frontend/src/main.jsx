import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import PaperPage from './paper/PaperPage.jsx'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <PaperPage />
  </StrictMode>,
)
