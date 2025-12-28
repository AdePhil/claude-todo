export type ColumnId = 'todo' | 'in-progress' | 'complete'

export interface Task {
  id: string
  title: string
  column: ColumnId
  createdAt: number
}

export interface AppState {
  tasks: Task[]
  notes: string
}

export const COLUMNS: { id: ColumnId; title: string }[] = [
  { id: 'todo', title: 'Todo' },
  { id: 'in-progress', title: 'In Progress' },
  { id: 'complete', title: 'Complete' },
]
