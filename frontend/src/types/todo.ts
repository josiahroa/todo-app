export type Todo = {
  id: number
  title: string
  description: string
  status: TodoStatus
  createdAt: Date
  updatedAt: Date
}

export type TodoStatus = 'all' | 'active' | 'completed'
