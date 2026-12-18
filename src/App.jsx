import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import Home from './pages/Home.jsx'
import NotFound from './pages/NotFound.jsx'
import ScrollManager from './components/ScrollManager.jsx'

// demo sites are lazy-loaded so the portfolio bundle stays small
const RestaurantDemo = lazy(() => import('./demos/RestaurantDemo.jsx'))
const RetailDemo = lazy(() => import('./demos/RetailDemo.jsx'))
const HotelDemo = lazy(() => import('./demos/HotelDemo.jsx'))

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ScrollManager />
      <Suspense fallback={<div className="min-h-screen" aria-busy="true" />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/demos/restaurant" element={<RestaurantDemo />} />
          <Route path="/demos/retail" element={<RetailDemo />} />
          <Route path="/demos/hotel" element={<HotelDemo />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </MotionConfig>
  )
}
