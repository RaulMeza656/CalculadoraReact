import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './estilo.css'
import { Calculadora } from './Calculadora'
import { Informacion } from './Informacion'

createRoot(document.getElementById('root')!).render(
  <StrictMode>

    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Calculadora />} />

        <Route path="/informacion" element={<Informacion />} />

      </Routes>

    </BrowserRouter>

  </StrictMode>
)