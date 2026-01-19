import ReactDOM from 'react-dom/client'
import App from './App'
import './global.css'
import { BrowserRouter } from 'react-router-dom'

ReactDOM.createRoot(document.getElementById('root')).render(
  <BrowserRouter basename='/sds-mvp'>
    <App />
  </BrowserRouter>
)