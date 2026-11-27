import { BrowserRouter, Navigate, Route, Routes } from 'react-router'
import { MotionConfig } from 'motion/react'
import PaginaInicio from './pages/PaginaInicio.jsx'

export default function App() {
  return (
    // reducedMotion="user": respeta la preferencia "reducir movimiento" del sistema operativo
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<PaginaInicio />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </MotionConfig>
  )
}
