import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { RickMortyApp } from './RickMortyApp'


createRoot(document.getElementById('root')!).render(
  <StrictMode>

    <RickMortyApp/>

  </StrictMode>,
)
