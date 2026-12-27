import PricingCard from '../components/PricingCard.jsx'
import { pricing } from '../data/pricing.js'

export default function Pricing() {
  return (
    <section>
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="text-4xl font-bold sm:text-5xl">Simple, transparent pricing</h1>
        <p className="mt-4 text-muted">Choose a plan that fits your creative workflow.</p>
      </div>
      <div className="mx-auto mt-12 grid max-w-5xl gap-5 md:grid-cols-3">
        {pricing.map((plan) => <PricingCard key={plan.name} {...plan} />)}
      </div>
      <p className="mt-4 text-center text-sm text-muted">Demo monthly pricing.</p>
    </section>
  )
}
