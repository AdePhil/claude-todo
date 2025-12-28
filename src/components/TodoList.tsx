'use client'

import { Task } from '@/lib/types'

interface TodoListProps {
  tasks: Task[]
  onMoveToInProgress: (id: string) => void
}

export function TodoList({ tasks, onMoveToInProgress }: TodoListProps) {
  const todoTasks = tasks.filter((t) => t.column === 'todo')

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-sm font-medium text-zinc-400 uppercase tracking-wide">Quick Tasks</h2>
        <span className="text-xs text-zinc-500">{todoTasks.length}</span>
      </div>

      <div className="flex-1 overflow-y-auto">
        {todoTasks.length === 0 ? (
          <p className="text-zinc-600 text-sm">No tasks in todo</p>
        ) : (
          <ul className="space-y-2">
            {todoTasks.map((task) => (
              <li
                key={task.id}
                className="group flex items-center gap-2 text-sm"
              >
                <button
                  onClick={() => onMoveToInProgress(task.id)}
                  className="w-4 h-4 rounded border border-zinc-600 hover:border-zinc-400 hover:bg-zinc-800 transition-colors flex-shrink-0"
                  aria-label="Move to in progress"
                />
                <span className="text-zinc-300 truncate">{task.title}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
