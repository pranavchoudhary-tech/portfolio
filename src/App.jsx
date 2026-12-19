import { Routes, Route } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import Home from './pages/Home.jsx'
import NotFound from './pages/NotFound.jsx'
import ScrollManager from './components/ScrollManager.jsx'
import SpotlightEffect from './components/SpotlightEffect.jsx'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ScrollManager />
      <SpotlightEffect />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </MotionConfig>
  )
}
