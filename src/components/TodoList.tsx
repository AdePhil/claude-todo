'use client'

import { Task } from '@/lib/types'

interface TodoListProps {
  tasks: Task[]
  onMoveToInProgress: (id: string) => void
}

export function TodoList({ tasks, onMoveToInProgress }: TodoListProps) {
  const todoTasks = tasks.filter((t) => t.column === 'todo')

  return (
    <div
      className="flex flex-col h-full rounded-2xl p-5 overflow-hidden"
      style={{ backgroundColor: '#161616', border: '1px solid #2A2A2A' }}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-5 pb-4" style={{ borderBottom: '1px solid #2A2A2A' }}>
        <div className="flex items-baseline gap-2">
          <h2
            className="text-lg font-bold"
            style={{ fontFamily: "'Syne', sans-serif", color: '#FAFAFA' }}
          >
            Quick Start
          </h2>
          <span
            className="text-sm"
            style={{ fontFamily: "'Instrument Serif', serif", fontStyle: 'italic', color: '#666666' }}
          >
            awaiting
          </span>
        </div>
        <div
          className="flex items-center justify-center w-8 h-8 rounded-lg text-sm font-bold"
          style={{ backgroundColor: 'rgba(255, 107, 74, 0.1)', color: '#FF6B4A' }}
        >
          {todoTasks.length}
        </div>
      </div>

      {/* Task List */}
      <div className="flex-1 overflow-y-auto -mx-2 px-2">
        {todoTasks.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center py-8">
            <div
              className="text-4xl mb-3"
              style={{ fontFamily: "'Instrument Serif', serif", fontStyle: 'italic', color: '#666666' }}
            >
              clear
            </div>
            <p className="text-xs uppercase tracking-widest" style={{ color: '#666666' }}>
              All caught up
            </p>
          </div>
        ) : (
          <ul className="space-y-2">
            {todoTasks.map((task, index) => (
              <li
                key={task.id}
                className="group flex items-center gap-3 p-3 rounded-xl transition-all duration-200 animate-slide-up"
                style={{ animationDelay: `${index * 0.05}s` }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#1C1C1C'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent'
                }}
              >
                <button
                  onClick={() => onMoveToInProgress(task.id)}
                  className="relative flex-shrink-0 w-5 h-5 rounded-md transition-colors duration-200"
                  style={{ border: '2px solid #3D3D3D' }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = '#CAFF4A'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = '#3D3D3D'
                  }}
                  aria-label="Move to in progress"
                />
                <span
                  className="text-sm truncate transition-colors duration-200"
                  style={{ fontFamily: "'Syne', sans-serif", color: '#A3A3A3' }}
                >
                  {task.title}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Footer */}
      {todoTasks.length > 0 && (
        <div className="mt-4 pt-4" style={{ borderTop: '1px solid #2A2A2A' }}>
          <p
            className="text-[10px] uppercase tracking-widest text-center"
            style={{ fontFamily: "'Syne', sans-serif", color: '#666666' }}
          >
            Click to start working
          </p>
        </div>
      )}
    </div>
  )
}
