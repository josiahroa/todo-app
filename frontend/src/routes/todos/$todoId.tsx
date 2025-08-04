import { createFileRoute } from '@tanstack/react-router'
import TodoDetails from '@/components/todo-details'

export const Route = createFileRoute('/todos/$todoId')({
  component: RouteComponent,
})

function RouteComponent() {
  return <TodoDetails />
}
