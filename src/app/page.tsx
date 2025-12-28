'use client'

import { useLocalStorage } from '@/hooks/useLocalStorage'
import { Task } from '@/lib/types'
import { KanbanBoard } from '@/components/KanbanBoard'
import { TodoList } from '@/components/TodoList'
import { NotesArea } from '@/components/NotesArea'

export default function Home() {
  const [tasks, setTasks] = useLocalStorage<Task[]>('vibe-board-tasks', [])
  const [notes, setNotes] = useLocalStorage<string>('vibe-board-notes', '')

  const handleMoveToInProgress = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, column: 'in-progress' as const } : t))
    )
  }

  return (
    <div className="h-screen flex flex-col bg-zinc-900">
      <header className="border-b border-zinc-800 px-6 py-4">
        <h1 className="text-lg font-semibold text-zinc-100">Vibe Board</h1>
      </header>

      <main className="flex-1 flex min-h-0 p-6 gap-6">
        <div className="flex-1 min-w-0">
          <KanbanBoard tasks={tasks} onTasksChange={setTasks} />
        </div>

        <aside className="w-72 flex flex-col gap-6 flex-shrink-0">
          <div className="flex-shrink-0 h-1/2">
            <TodoList tasks={tasks} onMoveToInProgress={handleMoveToInProgress} />
          </div>
          <div className="flex-1 min-h-0">
            <NotesArea notes={notes} onNotesChange={setNotes} />
          </div>
        </aside>
      </main>
    </div>
  )
}
