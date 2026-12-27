import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, Moon, Sparkles, Sun, X } from 'lucide-react'
import Button from './Button.jsx'
import { useTheme } from '../context/ThemeContext.jsx'

const links = [
  { label: 'Home', to: '/' },
  { label: 'Features', to: '/features' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'About', to: '/#about' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { theme, toggleTheme } = useTheme()
  const { pathname, hash } = useLocation()
  const close = () => setOpen(false)

  const linkClass = (to) =>
    `text-sm font-medium transition hover:text-text ${
      to === pathname + hash ? 'text-text' : 'text-muted'
    }`

  const renderLinks = () =>
    links.map(({ label, to }) => (
      <Link key={to} to={to} onClick={close} className={linkClass(to)}>
        {label}
      </Link>
    ))

  return (
    <header className="glass sticky top-0 z-50 border-x-0 border-t-0">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Link to="/" onClick={close} className="flex items-center gap-2 font-display text-lg font-bold">
          <span className="gradient-bg grid size-8 place-items-center rounded-lg text-white">
            <Sparkles size={18} />
          </span>
          MotionAI
        </Link>

        <div className="hidden items-center gap-8 md:flex">{renderLinks()}</div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            className="rounded-lg p-2 text-muted hover:text-text"
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <div className="hidden items-center gap-2 md:flex">
            <Button to="/generator" variant="ghost">Login</Button>
            <Button to="/generator">Get Started</Button>
          </div>

          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            className="rounded-lg p-2 md:hidden"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden md:hidden"
          >
            <div className="flex flex-col gap-4 px-5 pb-5 pt-2">
              {renderLinks()}
              <Button to="/generator" variant="secondary" onClick={close}>Login</Button>
              <Button to="/generator" onClick={close}>Get Started</Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}