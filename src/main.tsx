import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// Production pages arrive already rendered; the dev server's do not.
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
