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
      <form onSubmit={handleAddTask} className="mb-4">
        <div className="flex gap-2">
          <input
            type="text"
            value={newTaskTitle}
            onChange={(e) => setNewTaskTitle(e.target.value)}
            placeholder="Add a new task..."
            className="flex-1 bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2 text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none focus:ring-1 focus:ring-zinc-600"
          />
          <button
            type="submit"
            className="bg-zinc-700 hover:bg-zinc-600 text-zinc-100 px-4 py-2 rounded-lg text-sm font-medium transition-colors"
          >
            Add
          </button>
        </div>
      </form>

      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragStart={handleDragStart}
        onDragOver={handleDragOver}
        onDragEnd={handleDragEnd}
      >
        <div className="flex gap-4 flex-1 min-h-0">
          {COLUMNS.map((column) => (
            <KanbanColumn
              key={column.id}
              id={column.id}
              title={column.title}
              tasks={getTasksByColumn(column.id)}
              onDeleteTask={handleDeleteTask}
            />
          ))}
        </div>

        <DragOverlay>
          {activeTask ? (
            <div className="bg-zinc-800 border border-zinc-600 rounded-lg p-3 shadow-xl">
              <p className="text-sm text-zinc-100">{activeTask.title}</p>
            </div>
          ) : null}
        </DragOverlay>
      </DndContext>
    </div>
  )
}
