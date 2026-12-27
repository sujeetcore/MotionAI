import Button from '../components/Button.jsx'
import FeatureCard from '../components/FeatureCard.jsx'
import { detailedFeatures } from '../data/features.js'

export default function Features() {
  return (
    <>
      <header className="mx-auto mb-12 max-w-2xl text-center">
        <h1 className="text-4xl font-bold sm:text-5xl">Everything you need to shape a video</h1>
        <p className="mt-4 text-muted">
          These features describe the planned product. Generation stays simulated until an AI API is connected.
        </p>
      </header>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {detailedFeatures.map((f) => <FeatureCard key={f.title} {...f} />)}
      </div>

      <div className="mt-16 text-center">
        <Button to="/generator">Try the generator</Button>
      </div>
    </>
  )
}