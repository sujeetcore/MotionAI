import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'

export default function MainLayout() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) document.querySelector(hash)?.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [pathname, hash])

  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <main className="mx-auto max-w-6xl px-5 py-16">
        <Outlet />
      </main>
      <Footer />
    </MotionConfig>
  )
}