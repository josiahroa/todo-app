import { useQuery } from '@tanstack/react-query'
import axios from 'axios'
import { type TodoStatus } from '@/types/todo'

/**
 * Create count queries for a specific todo status type.
 * @param status - The status of the todos to count.
 * @returns The count of todos for the given status.
 */
export function useTodoCount(status: TodoStatus) {
  return useQuery({
    queryKey: ['todos', 'count', status],
    queryFn: async () => {
      return axios
        .get(`http://localhost:3000/todos/count?status=${status}`)
        .then((res) => {
          return res.data
        })
    },
  })
}
