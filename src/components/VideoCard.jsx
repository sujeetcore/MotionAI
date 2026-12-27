import { Play } from 'lucide-react'

export default function VideoCard({ title, category, colors }) {
  return (
    <article className="glass group overflow-hidden rounded-2xl">
      <div className={`grid aspect-video place-items-center bg-linear-to-br ${colors}`}>
        <Play className="text-white transition group-hover:scale-125" />
      </div>
      <div className="p-4">
        <h3 className="font-semibold">{title}</h3>
        <p className="text-sm text-muted">{category} · sample placeholder</p>
      </div>
    </article>
  )
}