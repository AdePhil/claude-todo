'use client'

import { useState } from 'react'
import {
  DndContext,
  DragOverlay,
  closestCorners,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragStartEvent,
  DragEndEvent,
  DragOverEvent,
} from '@dnd-kit/core'
import { sortableKeyboardCoordinates } from '@dnd-kit/sortable'
import { Task, ColumnId, COLUMNS } from '@/lib/types'
import { KanbanColumn } from './KanbanColumn'

interface KanbanBoardProps {
  tasks: Task[]
  onTasksChange: (tasks: Task[]) => void
}

export function KanbanBoard({ tasks, onTasksChange }: KanbanBoardProps) {
  const [activeTask, setActiveTask] = useState<Task | null>(null)
  const [newTaskTitle, setNewTaskTitle] = useState('')
  const [isFocused, setIsFocused] = useState(false)

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  )

  const getTasksByColumn = (columnId: ColumnId) => {
    return tasks.filter((task) => task.column === columnId)
  }

  const handleDragStart = (event: DragStartEvent) => {
    const task = tasks.find((t) => t.id === event.active.id)
    if (task) setActiveTask(task)
  }

  const handleDragOver = (event: DragOverEvent) => {
    const { active, over } = event
    if (!over) return

    const activeId = active.id as string
    const overId = over.id as string

    const activeTask = tasks.find((t) => t.id === activeId)
    if (!activeTask) return

    const isOverColumn = COLUMNS.some((col) => col.id === overId)

    if (isOverColumn) {
      const newColumn = overId as ColumnId
      if (activeTask.column !== newColumn) {
        const updatedTasks = tasks.map((t) =>
          t.id === activeId ? { ...t, column: newColumn } : t
        )
        onTasksChange(updatedTasks)
      }
    } else {
      const overTask = tasks.find((t) => t.id === overId)
      if (overTask && activeTask.column !== overTask.column) {
        const updatedTasks = tasks.map((t) =>
          t.id === activeId ? { ...t, column: overTask.column } : t
        )
        onTasksChange(updatedTasks)
      }
    }
  }

  const handleDragEnd = (event: DragEndEvent) => {
    setActiveTask(null)

    const { active, over } = event
    if (!over) return

    const activeId = active.id as string
    const overId = over.id as string

    if (activeId === overId) return

    const activeTask = tasks.find((t) => t.id === activeId)
    const overTask = tasks.find((t) => t.id === overId)

    if (!activeTask) return

    if (overTask && activeTask.column === overTask.column) {
      const columnTasks = tasks.filter((t) => t.column === activeTask.column)
      const otherTasks = tasks.filter((t) => t.column !== activeTask.column)

      const oldIndex = columnTasks.findIndex((t) => t.id === activeId)
      const newIndex = columnTasks.findIndex((t) => t.id === overId)

      const reorderedColumnTasks = [...columnTasks]
      const [removed] = reorderedColumnTasks.splice(oldIndex, 1)
      reorderedColumnTasks.splice(newIndex, 0, removed)

      onTasksChange([...otherTasks, ...reorderedColumnTasks])
    }
  }

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newTaskTitle.trim()) return

    const newTask: Task = {
      id: crypto.randomUUID(),
      title: newTaskTitle.trim(),
      column: 'todo',
      createdAt: Date.now(),
    }

    onTasksChange([...tasks, newTask])
    setNewTaskTitle('')
  }

  const handleDeleteTask = (id: string) => {
    onTasksChange(tasks.filter((t) => t.id !== id))
  }

  return (
    <div className="flex flex-col h-full">
      {/* Add Task Form */}
      <form onSubmit={handleAddTask} className="mb-6">
        <div
          className="relative flex gap-3 p-1 rounded-xl transition-all duration-300"
          style={{ backgroundColor: isFocused ? '#1C1C1C' : '#161616' }}
        >
          <div className="flex-1 relative">
            <input
              type="text"
              value={newTaskTitle}
              onChange={(e) => setNewTaskTitle(e.target.value)}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              placeholder="What needs to be done?"
              className="w-full bg-transparent px-4 py-3 text-sm focus:outline-none"
              style={{ fontFamily: "'Syne', sans-serif", color: '#FAFAFA' }}
            />
            {isFocused && (
              <div
                className="absolute bottom-0 left-4 right-4 h-[1px]"
                style={{ background: 'linear-gradient(to right, #FF6B4A, transparent)' }}
              />
            )}
          </div>
          <button
            type="submit"
            className="group relative px-6 py-3 rounded-lg text-sm font-semibold transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
            style={{ backgroundColor: '#FF6B4A', color: '#0D0D0D' }}
          >
            <span className="relative z-10">Add Task</span>
          </button>
        </div>
      </form>

      {/* Kanban Columns */}
      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragStart={handleDragStart}
        onDragOver={handleDragOver}
        onDragEnd={handleDragEnd}
      >
        <div className="flex gap-5 flex-1 min-h-0">
          {COLUMNS.map((column, index) => (
            <KanbanColumn
              key={column.id}
              id={column.id}
              title={column.title}
              tasks={getTasksByColumn(column.id)}
              onDeleteTask={handleDeleteTask}
              index={index}
            />
          ))}
        </div>

        <DragOverlay>
          {activeTask ? (
            <div
              className="rounded-xl p-4 shadow-2xl rotate-2"
              style={{
                backgroundColor: '#1C1C1C',
                border: '1px solid #FF6B4A',
                boxShadow: '0 25px 50px -12px rgba(255, 107, 74, 0.2)',
              }}
            >
              <p className="text-sm" style={{ fontFamily: "'Syne', sans-serif", color: '#FAFAFA' }}>
                {activeTask.title}
              </p>
            </div>
          ) : null}
        </DragOverlay>
      </DndContext>
    </div>
  )
}
