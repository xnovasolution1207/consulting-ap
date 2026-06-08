import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'

// Font Awesome icons (fa-solid / fa-brands / fa-regular used throughout the markup)
import '@fortawesome/fontawesome-free/css/all.min.css'

// Compiled theme stylesheets carried over from the original template
import './styles/7d9a8807af4cf6d5.css'
import './styles/a95755aaf0f15aa7.css'

// AP Consulting Group — overrides (must come last)
import './styles/custom.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
)
