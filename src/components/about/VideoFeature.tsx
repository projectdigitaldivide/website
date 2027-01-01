'use client'

import { useRef, useState } from 'react'
import { Play } from 'lucide-react'

export default function VideoFeature() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)

  function handlePlay() {
    if (!videoRef.current) return
    videoRef.current.play().catch(() => {})
  }

  return (
    <div className="relative overflow-hidden rounded-xl border border-line bg-media">
      <video
        ref={videoRef}
        controls
        playsInline
        preload="none"
        poster="/media/first-meeting-poster.jpg"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        className="aspect-video w-full object-cover"
      >
        <source src="/media/first-meeting.mp4" type="video/mp4" />
        Your browser does not support video playback.
      </video>

      {!playing && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-media/20">
          <button
            type="button"
            onClick={handlePlay}
            aria-label="Play the first meeting video"
            className="pointer-events-auto inline-flex h-16 w-16 items-center justify-center rounded-full bg-accent text-accent-fg shadow-lg transition-transform hover:scale-105 active:scale-95"
          >
            <Play size={26} fill="currentColor" className="translate-x-0.5" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  )
}
