import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'

// Questo comando prende il tuo <App /> e lo "inietta" dentro il div con id="root" dell'index.html
ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
        <App />
    </React.StrictMode>,
)