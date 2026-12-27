import { motion } from 'framer-motion'
import { Play } from 'lucide-react'

export default function FeatureCard({ icon: Icon, title, text, colors }) {
  return (
    <motion.article
      whileHover={{ y: -6 }}
      className="glass group overflow-hidden rounded-2xl hover:border-primary"
    >
      {colors && (
        <div className={`grid aspect-video place-items-center bg-linear-to-br text-white ${colors}`}>
          <div className="text-center">
            <Play className="mx-auto transition group-hover:scale-125" />
            <p className="mt-2 text-xs">Preview placeholder</p>
          </div>
        </div>
      )}
      <div className="p-6">
        <Icon className="text-accent" />
        <h3 className="mt-4 text-lg font-semibold">{title}</h3>
        <p className="mt-2 text-sm text-muted">{text}</p>
      </div>
    </motion.article>
  )
}