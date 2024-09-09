import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { ProjectProvider } from './contexts/api/ProjectContext.jsx'
import { GroupProvider } from './contexts/api/ProjectGroupContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ProjectProvider>
      <GroupProvider>
      <App />
      </GroupProvider>
    </ProjectProvider>
  </StrictMode>,
)
