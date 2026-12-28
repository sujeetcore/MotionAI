import { useEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Menu, Moon, Sun, X } from 'lucide-react'
import Sidebar from '../components/Sidebar.jsx'
import { useTheme } from '../context/ThemeContext.jsx'
import { motion, MotionConfig } from 'framer-motion'

export default function DashboardLayout() {
  const [open, setOpen] = useState(false)
  const { theme, toggleTheme } = useTheme()
  const { hash } = useLocation()

  useEffect(() => {
    if (hash) document.querySelector(hash)?.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [hash])

  return (
    <div className="lg:pl-64">
      <Sidebar open={open} onClose={() => setOpen(false)} />
      {open && <div className="fixed inset-0 z-30 bg-black/60 lg:hidden" onClick={() => setOpen(false)} />}
      <div className="flex justify-between p-4 lg:justify-end">
        <button className="lg:hidden" aria-label="Toggle sidebar" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        <button aria-label="Toggle theme" onClick={toggleTheme}>
          {theme === 'dark' ? <Sun /> : <Moon />}
        </button>
      </div>
      <main className="mx-auto max-w-5xl px-5 pb-16">
        <MotionConfig reducedMotion="user">
       <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
       <Outlet />
       </motion.div>
</MotionConfig>
      </main>
    </div>
  )
}