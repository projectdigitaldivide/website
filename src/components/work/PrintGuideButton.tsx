'use client'

import { Printer } from 'lucide-react'

export default function PrintGuideButton() {
  return (
    <button type="button" onClick={() => window.print()} className="btn-primary">
      <Printer size={16} aria-hidden="true" />
      Print / Save as PDF
    </button>
  )
}
