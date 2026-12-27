import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-4 px-5 py-8 text-sm text-muted">
        <p>© {new Date().getFullYear()} MotionAI. Demo project.</p>
        <nav className="flex gap-6">
          <Link to="/features">Features</Link>
          <Link to="/pricing">Pricing</Link>
          <Link to="/generator">Generator</Link>
        </nav>
      </div>
    </footer>
  )
}