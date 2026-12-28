import { useEffect, useState } from 'react'
import VideoPreview from '../components/VideoPreview.jsx'
import Button from '../components/Button.jsx'
import Reveal from '../components/Reveal.jsx'
import { videoService } from '../services/videoService.js'

const options = {
  style: ['Realistic', 'Cinematic', '3D Animation', 'Anime', 'Fantasy', 'Cartoon'],
  ratio: ['16:9', '9:16', '1:1'],
  duration: ['5 seconds', '10 seconds', '15 seconds'],
  resolution: ['720p', '1080p'],
}
const templates = ['A paper boat sailing down a rainy street', 'A drone shot over snowy mountains at sunrise']
const MAX = 500

function Section({ id, title, children }) {
  return (
    <section id={id} className="scroll-mt-24 pt-24">
      <Reveal>
        <h2 className="mb-8 text-center text-3xl font-bold">{title}</h2>
        {children}
      </Reveal>
    </section>
  )
}

export default function Generator() {
  const [mode, setMode] = useState('text')
  const [prompt, setPrompt] = useState('')
  const [image, setImage] = useState('')
  const [settings, setSettings] = useState({ style: 'Cinematic', ratio: '16:9', duration: '5 seconds', resolution: '720p' })
  const [error, setError] = useState('')
  const [job, setJob] = useState(null)
  const [history, setHistory] = useState(videoService.load)
  const [currentId, setCurrentId] = useState(null)
  const current = history.find((v) => v.id === currentId)

  useEffect(() => videoService.store(history), [history])
  useEffect(() => () => { if (image) URL.revokeObjectURL(image) }, [image])

  useEffect(() => {
    if (!job) return
    const timer = setTimeout(() => {
      if (job.progress < 100) return setJob({ ...job, progress: job.progress + 5 })
      const video = videoService.createDemo(job.data)
      setHistory((list) => [video, ...list])
      setCurrentId(video.id)
      setJob(null)
    }, 200)
    return () => clearTimeout(timer)
  }, [job])

  const generate = () => {
    if (prompt.trim().length < 10) return setError('Enter at least 10 characters.')
    if (mode === 'image' && !image) return setError('Upload an image first.')
    setError('')
    setJob({ progress: 0, data: { prompt: prompt.trim(), mode, ...settings } })
  }

  const upload = (e) => {
    const file = e.target.files[0]
    if (!file) return
    if (!file.type.startsWith('image/')) return setError('Choose an image file.')
    setImage(URL.createObjectURL(file))
    setError('')
  }

  return (
    <div id="create" className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold">Create Your AI Video</h1>
        <p className="text-muted">Bring your imagination to life. Demo mode: generation is simulated.</p>
      </header>

      <section className="glass space-y-4 rounded-2xl p-5">
        <div className="flex gap-2">
          {[['text', 'Text to Video'], ['image', 'Image to Video']].map(([key, label]) => (
            <Button key={key} variant={mode === key ? 'primary' : 'secondary'} onClick={() => setMode(key)}>{label}</Button>
          ))}
        </div>
        {mode === 'image' && (
          <div>
            <input type="file" accept="image/*" onChange={upload} aria-label="Upload image" />
            {image && <img src={image} alt="Upload preview" className="mt-3 max-h-48 rounded-xl" />}
          </div>
        )}
        <textarea value={prompt} onChange={(e) => setPrompt(e.target.value)} maxLength={MAX} rows={5}
          placeholder="Describe the video you want to create..." aria-label="Prompt"
          className="w-full rounded-xl border border-line bg-bg p-4" />
        <div className="flex justify-between text-sm text-muted">
          <Button variant="secondary" disabled={!prompt.trim()} onClick={() => setPrompt(videoService.enhance(prompt).slice(0, MAX))}>Enhance prompt</Button>
          <span>{prompt.length}/{MAX}</span>
        </div>

        <div id="settings" className="grid scroll-mt-6 gap-4 sm:grid-cols-2">
          {Object.entries(options).map(([key, list]) => (
            <label key={key} className="text-sm capitalize">
              {key === 'ratio' ? 'Aspect ratio' : key}
              <select value={settings[key]} onChange={(e) => setSettings({ ...settings, [key]: e.target.value })}
                className="mt-1 w-full rounded-lg border border-line bg-bg p-3">
                {list.map((o) => <option key={o}>{o}</option>)}
              </select>
            </label>
          ))}
        </div>

        {error && <p role="alert" className="text-red-400">{error}</p>}
        <Button onClick={generate} disabled={!!job} className="w-full">{job ? 'Generating…' : 'Generate Video'}</Button>
        {job && (
          <div role="status">
            <progress value={job.progress} max="100" className="w-full" />
            <p className="text-sm text-muted">Simulating: {job.progress}%, about {Math.ceil((100 - job.progress) / 25)}s left</p>
          </div>
        )}
      </section>

      {current && (
        <VideoPreview key={current.id} video={current}
          onRegenerate={() => !job && setJob({ progress: 0, data: current })}
          onSave={() => setHistory(history.map((v) => (v.id === current.id ? { ...v, saved: true } : v)))} />
      )}

      <Section id="templates" title="Templates">
        <div className="flex flex-wrap gap-2">
          {templates.map((t) => <Button key={t} variant="secondary" onClick={() => setPrompt(t)}>{t}</Button>)}
        </div>
      </Section>

      <Section id="videos" title="Recent Generations">
        {history.length === 0 && <p className="text-muted">No videos yet. Write a prompt to create your first demo.</p>}
        <ul className="space-y-3">
          {history.map((v) => (
            <li key={v.id} className="glass flex flex-wrap items-center gap-3 rounded-xl p-3">
              <button onClick={() => setCurrentId(v.id)} aria-label="Open preview" className="gradient-bg h-14 w-24 rounded-lg" />
              <div className="min-w-0 flex-1">
                <p className="truncate font-semibold">{v.prompt}</p>
                <p className="text-sm text-muted">{v.date} · {v.status}{v.saved && ' · Saved'}</p>
              </div>
              {v.url ? <a href={v.url} download>Download</a> : <span className="text-sm text-muted">No file to download</span>}
              <Button variant="ghost" onClick={() => setHistory(history.filter((x) => x.id !== v.id))}>Delete</Button>
            </li>
          ))}
        </ul>
      </Section>
    </div>
  )
}