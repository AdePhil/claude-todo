'use client'

import { useEffect, useState } from 'react'
import { useLocalStorage } from '@/hooks/useLocalStorage'
import { Task } from '@/lib/types'
import { KanbanBoard } from '@/components/KanbanBoard'
import { TodoList } from '@/components/TodoList'
import { NotesArea } from '@/components/NotesArea'

const getSampleTasks = (): Task[] => [
  { id: '1', title: 'Design new landing page', column: 'todo', createdAt: Date.now() - 86400000 },
  { id: '2', title: 'Review pull requests', column: 'todo', createdAt: Date.now() - 72000000 },
  { id: '3', title: 'Update documentation', column: 'todo', createdAt: Date.now() - 54000000 },
  { id: '4', title: 'Build authentication flow', column: 'in-progress', createdAt: Date.now() - 43200000 },
  { id: '5', title: 'Write unit tests for API', column: 'in-progress', createdAt: Date.now() - 36000000 },
  { id: '6', title: 'Set up CI/CD pipeline', column: 'complete', createdAt: Date.now() - 172800000 },
  { id: '7', title: 'Database schema design', column: 'complete', createdAt: Date.now() - 259200000 },
]

export default function Home() {
  const [tasks, setTasks] = useLocalStorage<Task[]>('vibe-board-tasks', [])
  const [notes, setNotes] = useLocalStorage<string>('vibe-board-notes', '')
  const [isLoaded, setIsLoaded] = useState(false)

  // Populate with sample tasks if empty (client-side only)
  useEffect(() => {
    if (tasks.length === 0) {
      setTasks(getSampleTasks())
    }
    setIsLoaded(true)
  }, [])

  const handleMoveToInProgress = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, column: 'in-progress' as const } : t))
    )
  }

  return (
    <div className="h-screen flex flex-col overflow-hidden" style={{ backgroundColor: '#0D0D0D', color: '#FAFAFA' }}>
      {/* Ambient Gradient Background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-[#FF6B4A] opacity-[0.03] blur-[120px] rounded-full" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-[#CAFF4A] opacity-[0.02] blur-[100px] rounded-full" />
      </div>

      {/* Header */}
      <header className="relative px-8 py-5 animate-fade-in" style={{ borderBottom: '1px solid #2A2A2A' }}>
        <div className="flex items-center justify-between">
          <div className="flex items-baseline gap-4">
            <h1 className="text-2xl font-bold tracking-tight" style={{ fontFamily: "'Syne', sans-serif", color: '#FAFAFA' }}>
              vibe<span style={{ color: '#FF6B4A' }}>.</span>board
            </h1>
            <span className="text-xs font-medium tracking-widest uppercase" style={{ color: '#666666' }}>
              Flow State
            </span>
          </div>
          <div className="flex items-center gap-3">
            <div className="h-2 w-2 rounded-full animate-pulse" style={{ backgroundColor: '#CAFF4A' }} />
            {isLoaded && (
              <span className="text-xs" style={{ fontFamily: "'Instrument Serif', serif", fontStyle: 'italic', color: '#666666' }}>
                {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}
              </span>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex min-h-0 p-8 gap-8 relative">
        {/* Kanban Board */}
        <div className="flex-1 min-w-0 animate-slide-up stagger-1" style={{ opacity: 0 }}>
          <KanbanBoard tasks={tasks} onTasksChange={setTasks} />
        </div>

        {/* Sidebar */}
        <aside className="w-80 flex flex-col gap-6 flex-shrink-0">
          <div className="flex-shrink-0 animate-slide-in stagger-2" style={{ opacity: 0, height: '45%' }}>
            <TodoList tasks={tasks} onMoveToInProgress={handleMoveToInProgress} />
          </div>
          <div className="flex-1 min-h-0 animate-slide-in stagger-3" style={{ opacity: 0 }}>
            <NotesArea notes={notes} onNotesChange={setNotes} />
          </div>
        </aside>
      </main>

      {/* Footer Accent Line */}
      <div className="h-[2px] bg-gradient-to-r from-transparent via-[#FF6B4A] to-transparent opacity-30" />
    </div>
  )
}
