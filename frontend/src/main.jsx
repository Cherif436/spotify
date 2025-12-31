import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { SongProvider } from './context/Song'
import { UserProvider } from './context/User'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <UserProvider>
      <SongProvider>
        <App />
      </SongProvider>      
    </UserProvider>    
  </StrictMode>,
)
