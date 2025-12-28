'use client'

interface NotesAreaProps {
  notes: string
  onNotesChange: (notes: string) => void
}

export function NotesArea({ notes, onNotesChange }: NotesAreaProps) {
  return (
    <div className="flex flex-col h-full">
      <h2 className="text-sm font-medium text-zinc-400 uppercase tracking-wide mb-3">Notes</h2>
      <textarea
        value={notes}
        onChange={(e) => onNotesChange(e.target.value)}
        placeholder="Jot down your thoughts..."
        className="flex-1 bg-zinc-900/50 border border-zinc-800 rounded-lg p-3 text-sm text-zinc-300 placeholder-zinc-600 resize-none focus:outline-none focus:ring-1 focus:ring-zinc-700"
      />
    </div>
  )
}
