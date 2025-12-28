'use client'

import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { Task } from '@/lib/types'

interface TaskCardProps {
  task: Task
  onDelete: (id: string) => void
  columnAccent: string
  index: number
}

export function TaskCard({ task, onDelete, columnAccent, index }: TaskCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    animationDelay: `${index * 0.05}s`,
  }

  return (
    <div
      ref={setNodeRef}
      style={{
        ...style,
        backgroundColor: isDragging ? '#252525' : '#1C1C1C',
        opacity: isDragging ? 0.5 : 1,
      }}
      className={`group relative rounded-xl p-4 cursor-grab active:cursor-grabbing transition-all duration-200 animate-scale-in ${
        isDragging ? 'scale-105 shadow-2xl z-50' : 'hover:translate-y-[-2px]'
      }`}
      {...attributes}
      {...listeners}
    >
      {/* Accent Line */}
      <div
        className="absolute left-0 top-3 bottom-3 w-[3px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
        style={{ backgroundColor: columnAccent }}
      />

      {/* Content */}
      <div className="flex items-start justify-between gap-3">
        <p
          className="text-sm break-words flex-1 leading-relaxed"
          style={{ fontFamily: "'Syne', sans-serif", color: '#FAFAFA' }}
        >
          {task.title}
        </p>

        {/* Delete Button */}
        <button
          onClick={(e) => {
            e.stopPropagation()
            onDelete(task.id)
          }}
          className="opacity-0 group-hover:opacity-100 flex items-center justify-center w-6 h-6 rounded-lg transition-all duration-200"
          style={{ color: '#666666' }}
          onMouseEnter={(e) => {
            e.currentTarget.style.color = '#FF6B4A'
            e.currentTarget.style.backgroundColor = 'rgba(255, 107, 74, 0.1)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.color = '#666666'
            e.currentTarget.style.backgroundColor = 'transparent'
          }}
          aria-label="Delete task"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </div>

      {/* Timestamp */}
      <div className="mt-3 pt-2" style={{ borderTop: '1px solid #2A2A2A' }}>
        <span
          className="text-[10px] uppercase tracking-wider"
          style={{ fontFamily: "'Syne', sans-serif", color: '#666666' }}
        >
          {new Date(task.createdAt).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
          })}
        </span>
      </div>
    </div>
  )
}
