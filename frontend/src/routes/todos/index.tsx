import { createFileRoute, redirect } from '@tanstack/react-router'
import TodoList from '@/components/todo-list'
import { type TodoStatus } from '@/types/todo'

export const Route = createFileRoute('/todos/')({
  component: RouteComponent,
  validateSearch: (search: Record<string, string>) => ({
    status: search.status as TodoStatus,
  }),
  /**
   * If the status query param is not set, redirect to the todos route with the status set to all
   * This handles the edge case where the user navigates directly to the /todos route
   */
  beforeLoad: ({ search }) => {
    if (!search.status) {
      throw redirect({ to: '/todos', search: { status: 'all' }, replace: true })
    }
  },
})

function RouteComponent() {
  return <TodoList />
}
