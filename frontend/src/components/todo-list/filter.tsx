import { Link } from '@tanstack/react-router'
import { Button } from '../ui/button'
import { Route } from '@/routes/todos'
import { type TodoStatus } from '@/types/todo'
import { cn } from '@/lib/utils'
import { useTodoCount } from '@/hooks/useTodoCount'

interface StatusFilterButtonProps {
  status: TodoStatus
  isCurrentFilter: boolean
  children: React.ReactNode
}

function StatusFilterButton({
  status,
  isCurrentFilter,
  children,
}: StatusFilterButtonProps) {
  return (
    <Link to="/todos" search={{ status }}>
      <Button size="sm" className={cn(!isCurrentFilter && 'bg-card')}>
        {children}
      </Button>
    </Link>
  )
}

function FilterLayout({ children }: { children: React.ReactNode }) {
  return <div className="flex flex-row gap-x-2">{children}</div>
}

export default function Filter() {
  const { status } = Route.useSearch()

  const { data: allTodosCount } = useTodoCount('all')
  const { data: activeTodosCount } = useTodoCount('active')
  const { data: completedTodosCount } = useTodoCount('completed')

  // This is used to determine if the selected status filter is equal to the compareFilter.
  // The button style is changed based on the result of this function.
  const isCurrentFilter = (compareFilter: string): boolean => {
    return status === compareFilter
  }

  return (
    <FilterLayout>
      <StatusFilterButton status="all" isCurrentFilter={isCurrentFilter('all')}>
        All
        {allTodosCount && <div>{allTodosCount.count}</div>}
      </StatusFilterButton>
      <StatusFilterButton
        status="active"
        isCurrentFilter={isCurrentFilter('active')}
      >
        Active
        {activeTodosCount && <div>{activeTodosCount.count}</div>}
      </StatusFilterButton>
      <StatusFilterButton
        status="completed"
        isCurrentFilter={isCurrentFilter('completed')}
      >
        Completed
        {completedTodosCount && <div>{completedTodosCount.count}</div>}
      </StatusFilterButton>
    </FilterLayout>
  )
}
