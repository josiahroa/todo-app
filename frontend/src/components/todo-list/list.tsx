import { useQuery } from '@tanstack/react-query'
import TodoRow from './todo-row'
import { Route } from '@/routes/todos'
import type { Todo } from '@/types/todo'

function ListLayout({ children }: { children: React.ReactNode }) {
  return <div className="flex flex-col mt-4">{children}</div>
}

export default function List() {
  const { status } = Route.useSearch()

  const { data: todos, isError } = useQuery({
    queryKey: ['todos', status],
    queryFn: async () => {
      return fetch(`http://localhost:3000/todos?status=${status}`).then((res) =>
        res.json(),
      )
    },
    placeholderData: (previousData) => previousData,
  })

  if (isError) {
    return <div>Error</div>
  }

  if (!todos) {
    return
  }

  const sortedTodos = todos.sort((a: Todo, b: Todo) => {
    return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
  })

  return (
    <ListLayout>
      {sortedTodos.map((todo: any) => (
        <TodoRow key={todo.id} todo={todo} />
      ))}
    </ListLayout>
  )
}
