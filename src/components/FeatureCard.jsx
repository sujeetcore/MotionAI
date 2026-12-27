export default function FeatureCard({ icon: Icon, title, text }) {
  return (
    <article className="glass rounded-2xl p-6 transition hover:-translate-y-1 hover:border-primary">
      <Icon className="text-accent" />
      <h3 className="mt-4 text-lg font-semibold">{title}</h3>
      <p className="mt-2 text-sm text-muted">{text}</p>
    </article>
  )
}