import { Link } from 'react-router-dom'

const variants = {
  primary: 'gradient-bg text-white shadow-lg shadow-primary/30 hover:brightness-110',
  secondary: 'glass text-text hover:border-primary',
  ghost: 'text-muted hover:text-text',
}

export default function Button({ to, variant = 'primary', className = '', children, ...props }) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition hover:-translate-y-0.5 ${variants[variant]} ${className}`

  if (to) {
    return <Link to={to} className={classes} {...props}>{children}</Link>
  }

  return <button type="button" className={classes} {...props}>{children}</button>
}