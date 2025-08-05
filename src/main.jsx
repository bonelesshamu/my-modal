import { createRoot } from 'react-dom/client'
import './index.css'
import MyComponent from './MyComponent'
import { ConfirmProvider } from './ConfirmContext';

createRoot(document.getElementById('root')).render(
  <ConfirmProvider>
    <MyComponent />
  </ConfirmProvider>
)
