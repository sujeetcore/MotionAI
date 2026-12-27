import { useState } from 'react'
import { Download, Pause, Play, RefreshCw, Save } from 'lucide-react'
import Button from './Button.jsx'

const ratios = { '16:9': 'aspect-video w-full', '9:16': 'aspect-[9/16] w-56', '1:1': 'aspect-square w-80 max-w-full' }

export default function VideoPreview({ video, onRegenerate, onSave }) {
  const [playing, setPlaying] = useState(false)

  return (
    <section className="glass rounded-2xl p-5">
      <div className={`mx-auto grid place-items-center overflow-hidden rounded-xl bg-black text-white ${ratios[video.ratio]}`}>
        {video.url ? (
          <video src={video.url} controls className="size-full" />
        ) : (
          <div className={`gradient-bg grid size-full place-items-center p-4 text-center ${playing ? 'animate-pulse' : ''}`}>
            <p>Simulated preview<br /><span className="text-sm">{video.prompt}</span></p>
          </div>
        )}
      </div>
      <div className="mt-4 flex flex-wrap justify-center gap-3">
        {!video.url && (
          <Button variant="secondary" onClick={() => setPlaying(!playing)}>
            {playing ? <Pause size={16} /> : <Play size={16} />} {playing ? 'Pause' : 'Play'}
          </Button>
        )}
        {video.url ? (
          <a href={video.url} download className="flex items-center gap-2"><Download size={16} /> Download</a>
        ) : (
          <Button variant="secondary" disabled className="opacity-50"><Download size={16} /> Download</Button>
        )}
        <Button variant="secondary" onClick={onRegenerate}><RefreshCw size={16} /> Regenerate</Button>
        <Button onClick={onSave} disabled={video.saved}><Save size={16} /> {video.saved ? 'Saved' : 'Save to My Videos'}</Button>
      </div>
    </section>
  )
}