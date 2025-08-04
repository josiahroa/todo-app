import { Checkbox } from '@/components/ui/checkbox'
import { cn } from '@/lib/utils'
import { Link } from '@tanstack/react-router'
import { useState } from 'react'
import type { Todo } from '@/types/todo'
import { Button } from '../ui/button'
import { Ellipsis, Pencil, Trash2 } from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from '../ui/dropdown-menu'
import { useDeleteTodo } from '@/hooks/useDeleteTodo'
import { useUpdateTodo } from '@/hooks/useUpdateTodo'

interface TodoProps {
  todo: Todo
}

export default function TodoRow({ todo }: TodoProps) {
  const [isChecked, setIsChecked] = useState(todo.status === 'completed')

  const { updateTodo } = useUpdateTodo()
  const deleteTodo = useDeleteTodo()

  const handleCheckboxChange = async (checked: boolean) => {
    setIsChecked(checked)
    updateTodo(todo, { status: checked ? 'completed' : 'active' })
  }

  return (
    <div className="flex flex-row gap-2 items-center justify-between hover:bg-muted p-2 px-4 rounded-md">
      <div className="flex flex-row gap-2 items-center">
        <Checkbox checked={isChecked} onCheckedChange={handleCheckboxChange} />
        <Link to="/todos/$todoId" params={{ todoId: todo.id.toString() }}>
          <p className={cn(isChecked && 'line-through', 'font-medium')}>
            {todo.title}
          </p>
        </Link>
      </div>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon" className="cursor-pointer">
            <Ellipsis className="w-4 h-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="bg-card border border-border">
          <DropdownMenuItem asChild>
            <Link to="/todos/$todoId" params={{ todoId: todo.id.toString() }}>
              <Pencil className="w-4 h-4" />
              <p>Edit</p>
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem
            variant="destructive"
            onClick={() => {
              deleteTodo.mutate(todo)
            }}
          >
            <Trash2 className="w-4 h-4" />
            <p>Delete</p>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}
