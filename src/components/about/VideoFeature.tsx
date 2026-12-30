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
    <div className="relative overflow-hidden rounded-xl border border-line bg-[#18181B]">
      <video
        ref={videoRef}
        controls
        playsInline
        preload="metadata"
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
        <button
          type="button"
          onClick={handlePlay}
          aria-label="Play the first meeting video"
          className="group absolute inset-0 flex items-center justify-center bg-[#18181B]/25 transition-colors hover:bg-[#18181B]/15"
        >
          <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-[#1E4959] text-white shadow-lg transition-transform group-hover:scale-105 group-active:scale-95 dark:bg-[#7AB8CA] dark:text-[#0D1117]">
            <Play size={26} fill="currentColor" className="translate-x-0.5" aria-hidden="true" />
          </span>
        </button>
      )}
    </div>
  )
}
