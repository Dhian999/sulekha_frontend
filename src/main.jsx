import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Provider } from 'react-redux'
import store from './store/index.js'
import '../src/styles/global.scss'
import  '../src/styles/users.scss'
import  '../src/styles/userCard.scss'
import { Toaster } from 'sonner';

createRoot(document.getElementById('root')).render(
  <StrictMode>
     <Toaster position="top-right" richColors />
    <Provider store={store}> 
      <App />
    </Provider>
  </StrictMode>
)