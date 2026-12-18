import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { Provider } from 'react-redux'
import './styles/tokens.css'
import './styles/animations.css'
import './index.css'
import App from './App.jsx'
import { BentoProvider } from './context/BentoContext.jsx'
import { store } from './redux/store.js'

// BrowserRouter has to wrap the app or routing won't work
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Provider store={store}>
        <BentoProvider>
          <App />
        </BentoProvider>
      </Provider>
    </BrowserRouter>
  </StrictMode>,
)
