import { useState } from 'react'
import Button from '../components/Button.jsx'
import PricingCard from '../components/PricingCard.jsx'
import { comparison, pricing } from '../data/pricing.js'

const faqs = [
  ['Can I pay now?', 'No. Payments are not connected in this demo.'],
  ['How much does yearly Pro save?', 'At these demo prices, $38 compared with 12 monthly payments.'],
  ['How does Enterprise pricing work?', 'It would depend on team size, limits and integrations.'],
]

export default function Pricing() {
  const [annual, setAnnual] = useState(false)

  return (
    <>
      <header className="text-center">
        <h1 className="text-4xl font-bold sm:text-5xl">Choose your plan</h1>
        <p className="mt-4 text-muted">Demo pricing until real plans are configured.</p>
        <div className="mt-6 inline-flex gap-2">
          <Button variant={annual ? 'secondary' : 'primary'} aria-pressed={!annual} onClick={() => setAnnual(false)}>
            Monthly
          </Button>
          <Button variant={annual ? 'primary' : 'secondary'} aria-pressed={annual} onClick={() => setAnnual(true)}>
            Yearly
          </Button>
        </div>
      </header>

      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {pricing.map((p) => <PricingCard key={p.name} {...p} annual={annual} />)}
      </div>

      <h2 className="mb-6 mt-20 text-center text-3xl font-bold">Compare plans</h2>
      <div className="glass overflow-x-auto rounded-2xl">
        <table className="w-full min-w-xl text-left text-sm">
          <thead>
            <tr>
              {['Feature', ...pricing.map((p) => p.name)].map((h) => (
                <th key={h} className="p-4">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {comparison.map(([feature, ...values]) => (
              <tr key={feature} className="border-t border-line">
                <th className="p-4 font-medium">{feature}</th>
                {values.map((v, i) => <td key={i} className="p-4 text-muted">{v}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="mb-6 mt-20 text-center text-3xl font-bold">Pricing questions</h2>
      <div className="mx-auto max-w-2xl space-y-3">
        {faqs.map(([q, a]) => (
          <details key={q} className="glass rounded-xl p-4">
            <summary className="cursor-pointer font-semibold">{q}</summary>
            <p className="mt-2 text-muted">{a}</p>
          </details>
        ))}
      </div>
    </>
  )
}