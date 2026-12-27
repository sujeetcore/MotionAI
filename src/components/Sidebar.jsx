import { Link } from 'react-router-dom'
import { Clapperboard, LayoutDashboard, LayoutTemplate, Library, Settings, Sparkles, User } from 'lucide-react'
import Button from './Button.jsx'

const items = [
  ['Dashboard', '/generator', LayoutDashboard],
  ['AI Video Generator', '/generator#create', Clapperboard],
  ['My Videos', '/generator#videos', Library],
  ['Templates', '/generator#templates', LayoutTemplate],
  ['Settings', '/generator#settings', Settings],
]

export default function Sidebar({ open, onClose }) {
  return (
    <aside className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-line bg-surface p-5 transition-all lg:visible lg:translate-x-0 ${open ? 'translate-x-0' : 'invisible -translate-x-full'}`}>
      <Link to="/" className="flex items-center gap-2 font-display text-lg font-bold">
        <Sparkles className="text-accent" /> MotionAI
      </Link>
      <nav className="mt-8 flex-1 space-y-1">
        {items.map(([label, to, Icon]) => (
          <Link key={label} to={to} onClick={onClose} className="flex items-center gap-3 rounded-lg p-3 text-sm text-muted hover:bg-primary/15 hover:text-text">
            <Icon size={18} /> {label}
          </Link>
        ))}
      </nav>
      <p className="mb-4 flex items-center gap-3 text-sm"><User size={18} /> Demo User</p>
      <Button to="/pricing">Upgrade Plan</Button>
    </aside>
  )
}