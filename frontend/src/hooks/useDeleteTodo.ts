import { useMutation, useQueryClient } from '@tanstack/react-query'
import axios from 'axios'
import { type Todo } from '@/types/todo'

export function useDeleteTodo() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (todo: Todo) => {
      return axios.delete(`http://localhost:3000/todos/${todo.id}`)
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['todos'] })
    },
  })
}
