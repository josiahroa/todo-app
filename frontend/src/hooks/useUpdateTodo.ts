import { useMutation, useQueryClient } from '@tanstack/react-query'
import axios from 'axios'
import { type Todo, type TodoStatus } from '@/types/todo'

type UpdateTodo = {
  title?: string
  description?: string
  status?: TodoStatus
}

export function useUpdateTodo() {
  const queryClient = useQueryClient()

  const mutation = useMutation({
    mutationFn: async ({
      todo,
      newTodo,
    }: {
      todo: Todo
      newTodo: UpdateTodo
    }) => {
      return axios.put(`http://localhost:3000/todos/${todo.id}`, newTodo)
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['todos'] })
    },
  })

  const updateTodo = (todo: Todo, newTodo: UpdateTodo) => {
    mutation.mutate({ todo, newTodo })
  }

  return { updateTodo, mutation }
}
