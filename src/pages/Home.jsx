import { useState } from 'react'
import { motion } from 'framer-motion'
import { Play } from 'lucide-react'
import Button from '../components/Button.jsx'
import FeatureCard from '../components/FeatureCard.jsx'
import VideoCard from '../components/VideoCard.jsx'
import PricingCard from '../components/PricingCard.jsx'
import { features } from '../data/features.js'
import { videos } from '../data/videos.js'
import { pricing } from '../data/pricing.js'

const benefits = ['From idea to draft faster', 'Many visual styles', 'One simple workflow']
const steps = ['Enter your prompt', 'Select a video style', 'Generate your video', 'Preview and download']
const faqs = [
  ['Are the videos real AI output?', 'Not yet. Generation is simulated until an AI API is connected.'],
  ['Is the pricing final?', 'No. These are demo prices.'],
  ['Can I start from an image?', 'Yes, the generator will include an Image to Video mode.'],
]
const categories = ['All', 'Cinematic', 'Animation', 'Realistic', 'Fantasy']

function Section({ id, title, children }) {
  return (
    <section id={id} className="scroll-mt-24 pt-24">
      <h2 className="mb-8 text-center text-3xl font-bold">{title}</h2>
      {children}
    </section>
  )
}

export default function Home() {
  const [category, setCategory] = useState('All')
  const shown = videos.filter((v) => category === 'All' || v.category === category)

  return (
    <>
      <section className="relative text-center">
        <div className="aurora pointer-events-none absolute inset-0 -z-10" />
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="mx-auto max-w-3xl text-4xl font-bold sm:text-6xl">
            Turn Your Ideas Into Stunning Videos With AI.
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-muted">
            Create videos from text prompts, images and creative ideas.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button to="/generator">Start Creating Free</Button>
            <Button to="/features" variant="secondary">Explore Features</Button>
          </div>
        </motion.div>

        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 6, repeat: Infinity }}
          className="glass mx-auto mt-14 max-w-3xl rounded-3xl p-3"
        >
          <div className="grid aspect-video place-items-center rounded-2xl bg-linear-to-br from-primary via-secondary to-accent text-white">
            <div>
              <Play size={48} className="mx-auto" />
              <p className="mt-3 text-sm">Preview placeholder</p>
            </div>
          </div>
        </motion.div>
      </section>

      <div className="mt-16 grid gap-4 text-center sm:grid-cols-3">
        {benefits.map((b) => <p key={b} className="glass rounded-2xl p-5 font-semibold">{b}</p>)}
      </div>

      <Section title="Features">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => <FeatureCard key={f.title} {...f} />)}
        </div>
      </Section>

      <Section id="about" title="How it works">
        <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <li key={step} className="border-t-2 border-primary pt-4">
              <span className="text-accent">Step {i + 1}</span>
              <p className="mt-1 font-semibold">{step}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section title="Showcase">
        <div className="mb-6 flex flex-wrap justify-center gap-2">
          {categories.map((c) => (
            <Button key={c} variant={c === category ? 'primary' : 'secondary'} onClick={() => setCategory(c)}>
              {c}
            </Button>
          ))}
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {shown.map((v) => <VideoCard key={v.id} {...v} />)}
        </div>
      </Section>

      <Section title="Pricing">
        <div className="grid gap-5 md:grid-cols-3">
          {pricing.map((p) => <PricingCard key={p.name} {...p} />)}
        </div>
        <p className="mt-4 text-center text-sm text-muted">Demo monthly pricing.</p>
      </Section>

      <Section title="Questions">
        <div className="mx-auto max-w-2xl space-y-3">
          {faqs.map(([q, a]) => (
            <details key={q} className="glass rounded-xl p-4">
              <summary className="cursor-pointer font-semibold">{q}</summary>
              <p className="mt-2 text-muted">{a}</p>
            </details>
          ))}
        </div>
      </Section>

      <section className="gradient-bg mt-24 rounded-3xl px-6 py-16 text-center text-white">
        <h2 className="text-3xl font-bold">Your Next Great Video Starts Here.</h2>
        <Button to="/generator" variant="secondary" className="mt-6 text-white">Start Creating Free</Button>
      </section>
    </>
  )
}