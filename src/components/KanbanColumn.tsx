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
  index: number
}

const columnAccents: Record<ColumnId, { color: string; bg: string }> = {
  'todo': { color: '#FF6B4A', bg: 'rgba(255, 107, 74, 0.08)' },
  'in-progress': { color: '#CAFF4A', bg: 'rgba(202, 255, 74, 0.08)' },
  'complete': { color: '#A3A3A3', bg: 'rgba(163, 163, 163, 0.08)' },
}

export function KanbanColumn({ id, title, tasks, onDeleteTask, index }: KanbanColumnProps) {
  const { setNodeRef, isOver } = useDroppable({ id })
  const accent = columnAccents[id]

  return (
    <div className="flex flex-col flex-1 min-w-0">
      {/* Column Header */}
      <div className="flex items-center justify-between mb-4 pb-3" style={{ borderBottom: '1px solid #2A2A2A' }}>
        <div className="flex items-center gap-3">
          <div
            className="w-1.5 h-6 rounded-full"
            style={{ backgroundColor: accent.color }}
          />
          <h2
            className="text-sm font-semibold uppercase tracking-wider"
            style={{ fontFamily: "'Syne', sans-serif", color: '#A3A3A3' }}
          >
            {title}
          </h2>
        </div>
        <div
          className="flex items-center justify-center min-w-[28px] h-7 px-2 rounded-lg text-xs font-bold"
          style={{
            backgroundColor: accent.bg,
            color: accent.color,
            fontFamily: "'Syne', sans-serif",
          }}
        >
          {tasks.length}
        </div>
      </div>

      {/* Drop Zone */}
      <div
        ref={setNodeRef}
        className="flex-1 rounded-xl p-3 min-h-[200px] transition-all duration-300"
        style={{
          backgroundColor: isOver ? '#1C1C1C' : 'rgba(22, 22, 22, 0.5)',
          border: `1px dashed ${isOver ? accent.color : '#2A2A2A'}`,
          boxShadow: isOver ? `0 0 0 2px ${accent.color}30` : 'none',
        }}
      >
        <SortableContext items={tasks.map(t => t.id)} strategy={verticalListSortingStrategy}>
          <div className="flex flex-col gap-3">
            {tasks.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <div
                  className="text-3xl mb-3"
                  style={{ fontFamily: "'Instrument Serif', serif", fontStyle: 'italic', color: '#666666' }}
                >
                  {id === 'todo' ? 'begin' : id === 'in-progress' ? 'focus' : 'celebrate'}
                </div>
                <p className="text-xs uppercase tracking-widest" style={{ color: '#666666' }}>
                  {id === 'todo' ? 'Drop tasks here' : id === 'in-progress' ? 'Work in motion' : 'Victories await'}
                </p>
              </div>
            ) : (
              tasks.map((task, taskIndex) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onDelete={onDeleteTask}
                  columnAccent={accent.color}
                  index={taskIndex}
                />
              ))
            )}
          </div>
        </SortableContext>
      </div>
    </div>
  )
}
