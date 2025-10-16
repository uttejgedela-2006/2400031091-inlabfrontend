import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'



import Registration from './components/Registration.jsx'

import EmailPasswordForm from './components/EmailPasswordForm.jsx'



createRoot(document.getElementById('root')).render(
  <StrictMode>
    <EmailPasswordForm />
  </StrictMode>,
)
