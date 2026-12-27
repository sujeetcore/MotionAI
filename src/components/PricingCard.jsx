import { Check } from 'lucide-react'
import Button from './Button.jsx'

export default function PricingCard({ name, price, yearly, perks, featured, annual }) {
  const amount = annual ? yearly : price

  return (
    <article className={`glass flex flex-col rounded-2xl p-6 ${featured ? 'border-primary shadow-xl shadow-primary/20' : ''}`}>
      <h3 className="text-lg font-semibold">{name}</h3>
      <p className="mt-3 font-display text-4xl font-bold">
        {amount}
        {amount !== 'Custom' && (
          <span className="text-sm font-normal text-muted"> /{annual ? 'year' : 'month'}</span>
        )}
      </p>
      <ul className="my-6 flex-1 space-y-3 text-sm text-muted">
        {perks.map((perk) => (
          <li key={perk} className="flex gap-2"><Check size={18} className="text-accent" />{perk}</li>
        ))}
      </ul>
      <Button to="/generator" variant={featured ? 'primary' : 'secondary'}>Get Started</Button>
    </article>
  )
}