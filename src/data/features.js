import { Download, Image, Scissors, Type, WandSparkles, Zap } from 'lucide-react'

export const features = [
  { icon: Type, title: 'Text to Video', text: 'Describe a scene and turn it into a video.' },
  { icon: Image, title: 'Image to Video', text: 'Upload a still and give it motion.' },
  { icon: WandSparkles, title: 'AI Animation', text: 'Animate characters and objects from a prompt.' },
  { icon: Scissors, title: 'Smart Video Editing', text: 'Trim and refine clips without complex tools.' },
  { icon: Download, title: 'High-Quality Export', text: 'Export in 720p or 1080p.' },
  { icon: Zap, title: 'Fast Rendering', text: 'Follow progress while your clip renders.' },
]

import {
  Clapperboard, History, MonitorPlay, Palette, PersonStanding,
} from 'lucide-react'

export const detailedFeatures = [
  { icon: Type, title: 'Text-to-Video Generation', text: 'Describe the subject, action and mood, then turn that prompt into a clip.', colors: 'from-primary to-secondary' },
  { icon: Image, title: 'Image-to-Video Generation', text: 'Upload a photo or artwork and add camera movement and motion.', colors: 'from-secondary to-accent' },
  { icon: Clapperboard, title: 'AI Cinematic Effects', text: 'Add film-style lighting, depth and camera moves to your scene.', colors: 'from-surface to-primary' },
  { icon: PersonStanding, title: 'Character Animation', text: 'Give characters gestures and movement that match your prompt.', colors: 'from-accent to-primary' },
  { icon: Palette, title: 'Multiple Video Styles', text: 'Choose Realistic, Cinematic, 3D, Anime, Fantasy or Cartoon.', colors: 'from-primary to-accent' },
  { icon: WandSparkles, title: 'Smart Prompt Enhancement', text: 'Expand a short idea into a more detailed prompt before generating.', colors: 'from-secondary to-primary' },
  { icon: MonitorPlay, title: 'Video Resolution Options', text: 'Pick 720p for quick drafts or 1080p for sharper results.', colors: 'from-accent to-secondary' },
  { icon: Download, title: 'Video Download', text: 'Save a finished video file to your device once one is available.', colors: 'from-surface to-secondary' },
  { icon: History, title: 'Video History', text: 'Return to earlier generations and remove the ones you no longer need.', colors: 'from-primary to-surface' },
]