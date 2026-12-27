import FeatureCard from '../components/FeatureCard.jsx'
import { features } from '../data/features.js'

export default function Features() {
  return (
    <section>
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="text-4xl font-bold sm:text-5xl">Features</h1>
        <p className="mt-4 text-muted">
          Everything you need to turn creative ideas into engaging videos.
        </p>
      </div>
      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((feature) => <FeatureCard key={feature.title} {...feature} />)}
      </div>
    </section>
  )
}
