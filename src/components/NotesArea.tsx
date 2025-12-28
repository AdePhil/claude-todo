'use client'

import { useState } from 'react'

interface NotesAreaProps {
  notes: string
  onNotesChange: (notes: string) => void
}

export function NotesArea({ notes, onNotesChange }: NotesAreaProps) {
  const [isFocused, setIsFocused] = useState(false)

  const wordCount = notes.trim() ? notes.trim().split(/\s+/).length : 0

  return (
    <div
      className="flex flex-col h-full rounded-2xl p-5 transition-all duration-300"
      style={{
        backgroundColor: '#161616',
        border: `1px solid ${isFocused ? 'rgba(45, 212, 191, 0.3)' : '#2A2A2A'}`,
      }}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4 pb-3" style={{ borderBottom: '1px solid #2A2A2A' }}>
        <div className="flex items-baseline gap-2">
          <h2
            className="text-lg font-bold"
            style={{ fontFamily: "'Syne', sans-serif", color: '#FAFAFA' }}
          >
            Notes
          </h2>
          <span
            className="text-sm"
            style={{ fontFamily: "'Instrument Serif', serif", fontStyle: 'italic', color: '#666666' }}
          >
            thoughts
          </span>
        </div>
        {isFocused && (
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: '#2DD4BF' }} />
            <span className="text-[10px] uppercase tracking-wider" style={{ color: '#666666' }}>
              editing
            </span>
          </div>
        )}
      </div>

      {/* Textarea */}
      <div className="flex-1 relative">
        <textarea
          value={notes}
          onChange={(e) => onNotesChange(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder="Capture your thoughts, ideas, and context..."
          className="w-full h-full bg-transparent text-sm resize-none focus:outline-none leading-relaxed"
          style={{ fontFamily: "'Syne', sans-serif", color: '#FAFAFA' }}
        />

        {/* Decorative Quote Mark */}
        {!notes && !isFocused && (
          <div
            className="absolute top-0 right-0 text-6xl pointer-events-none select-none"
            style={{ fontFamily: "'Instrument Serif', serif", lineHeight: 1, color: '#2A2A2A' }}
          >
            &ldquo;
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="mt-3 pt-3 flex items-center justify-between" style={{ borderTop: '1px solid #2A2A2A' }}>
        <span
          className="text-[10px] uppercase tracking-widest"
          style={{ fontFamily: "'Syne', sans-serif", color: '#666666' }}
        >
          {wordCount} {wordCount === 1 ? 'word' : 'words'}
        </span>
        {notes.length > 0 && (
          <button
            onClick={() => onNotesChange('')}
            className="text-[10px] uppercase tracking-widest transition-colors"
            style={{ fontFamily: "'Syne', sans-serif", color: '#666666' }}
            onMouseEnter={(e) => { e.currentTarget.style.color = '#2DD4BF' }}
            onMouseLeave={(e) => { e.currentTarget.style.color = '#666666' }}
          >
            Clear
          </button>
        )}
      </div>
    </div>
  )
}
