import './index.css'
import React from 'react'
import ReactDOM from 'react-dom/client'
import { Provider } from "@/components/ui/provider"
import { BrowserRouter } from 'react-router-dom'
import App from './App.js'

ReactDOM.createRoot(document.getElementById("root")!).render(
    <React.StrictMode>
        <Provider forcedTheme='light'>
            <BrowserRouter>
                <App />
            </BrowserRouter>
        </Provider>
    </React.StrictMode>,
)