'use client'

import { useDroppable } from '@dnd-kit/core'
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable'
import { Task, ColumnId } from '@/lib/types'
import { TaskCard } from './TaskCard'

interface KanbanColumnProps {
  id: ColumnId
  title: string
  tasks: Task[]
  onDeleteTask: (id: string) => void
}

export function KanbanColumn({ id, title, tasks, onDeleteTask }: KanbanColumnProps) {
  const { setNodeRef, isOver } = useDroppable({ id })

  return (
    <div className="flex flex-col flex-1 min-w-0">
      <div className="flex items-center gap-2 mb-3">
        <h2 className="text-sm font-medium text-zinc-400 uppercase tracking-wide">{title}</h2>
        <span className="text-xs text-zinc-500 bg-zinc-800 px-2 py-0.5 rounded-full">
          {tasks.length}
        </span>
      </div>
      <div
        ref={setNodeRef}
        className={`flex-1 bg-zinc-900/50 rounded-lg p-2 min-h-[200px] transition-colors ${
          isOver ? 'bg-zinc-800/50 ring-1 ring-zinc-700' : ''
        }`}
      >
        <SortableContext items={tasks.map(t => t.id)} strategy={verticalListSortingStrategy}>
          <div className="flex flex-col gap-2">
            {tasks.map((task) => (
              <TaskCard key={task.id} task={task} onDelete={onDeleteTask} />
            ))}
          </div>
        </SortableContext>
      </div>
    </div>
  )
}
