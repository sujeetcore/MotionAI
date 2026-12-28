import { useState } from 'react'
import { WandSparkles } from 'lucide-react'
import { LoaderCircle } from 'lucide-react'

export default function Generator() {
  const [prompt, setPrompt] = useState('')

  return (
    <section className="mx-auto max-w-2xl">
      <div className="text-center">
        <h1 className="text-4xl font-bold sm:text-5xl">AI Video Generator</h1>
        <p className="mt-4 text-muted">Describe the video you want to create.</p>
      </div>
      <form className="glass mt-10 rounded-2xl p-6" onSubmit={(event) => event.preventDefault()}>
        <label htmlFor="video-prompt" className="font-semibold">Your prompt</label>
        <textarea
          id="video-prompt"
          value={prompt}
          onChange={(event) => setPrompt(event.target.value)}
          placeholder="A cinematic shot of a mountain lake at sunrise..."
          rows={5}
          className="mt-3 w-full resize-y rounded-xl border border-line bg-bg p-4 text-text placeholder:text-muted"
        />
        <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-muted">Video generation is simulated until an AI provider is connected.</p>

          <Button onClick={generate} disabled={!!job} className="w-full">
          {job && <LoaderCircle size={18} className="animate-spin" />}
          {job ? 'Generating…' : 'Generate Video'}
          </Button>
        </div>
      </form>
    </section>
  )
}
