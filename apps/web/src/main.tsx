import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

import { BrowserRouter } from 'react-router-dom'
import { HandTrackingProvider } from './context/HandTrackingContext'

createRoot(document.getElementById('root')!).render(
  <BrowserRouter>
    <HandTrackingProvider>
      <App />
    </HandTrackingProvider>
  </BrowserRouter>,
)
