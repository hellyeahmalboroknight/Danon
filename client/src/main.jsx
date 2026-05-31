import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { PlayerProvider } from './context/PlayerContext.jsx'
import './i18n.js'

createRoot(document.getElementById('root')).render(
  <PlayerProvider>
    <App />
  </PlayerProvider>
)
