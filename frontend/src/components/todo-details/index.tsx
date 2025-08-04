import { useQuery } from '@tanstack/react-query'
import AppLayout from '@/components/layouts/app-layout'
import { Route } from '@/routes/todos/$todoId'
import { Badge } from '@/components/ui/badge'
import { Button } from '../ui/button'
import { useDeleteTodo } from '@/hooks/useDeleteTodo'
import { useNavigate } from '@tanstack/react-router'
import { useState } from 'react'
import { Input } from '../ui/input'
import { Textarea } from '../ui/textarea'
import { useForm } from '@tanstack/react-form'
import { useUpdateTodo } from '@/hooks/useUpdateTodo'

export default function TodoDetails() {
  const [isEditing, setIsEditing] = useState(false)

  const { todoId } = Route.useParams()
  const navigate = useNavigate()

  const { data: todo } = useQuery({
    queryKey: ['todos', todoId],
    queryFn: () =>
      fetch(`http://localhost:3000/todos/${todoId}`).then((res) => res.json()),
  })

  const deleteTodo = useDeleteTodo()
  const updateTodo = useUpdateTodo()

  const form = useForm({
    defaultValues: {
      title: todo?.title || '',
      description: todo?.description || '',
    },
    onSubmit: async (values) => {
      try {
        await updateTodo.mutation.mutateAsync({
          todo: todo,
          newTodo: {
            title: values.value.title,
            description: values.value.description,
          },
        })
      } catch (error) {
        console.error('Error updating todo', error)
      } finally {
        setIsEditing(false)
      }
    },
  })

  async function handleDeleteTodo() {
    await deleteTodo.mutateAsync(todo)
    navigate({ to: '/todos', search: { status: 'all' } })
  }

  if (!todo) {
    return <div>Loading...</div>
  }

  return (
    <AppLayout>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          form.handleSubmit()
        }}
      >
        <div className="flex flex-row justify-between gap-x-2 mb-2">
          <div className="flex flex-row items-center gap-x-2">
            {isEditing ? (
              <form.Field name="title">
                {(field) => (
                  <Input
                    value={field.state.value}
                    onChange={(e) => field.handleChange(e.target.value)}
                    className="text-2xl font-bold"
                  />
                )}
              </form.Field>
            ) : (
              <h1 className="text-2xl font-bold">{todo.title}</h1>
            )}
            {!isEditing && (
              <Badge>{todo.status === 'active' ? 'Active' : 'Completed'}</Badge>
            )}
          </div>

          <div className="flex flex-row gap-x-2">
            {isEditing ? (
              <>
                <Button
                  variant="outline"
                  type="button"
                  onClick={() => setIsEditing(false)}
                >
                  Cancel
                </Button>
                <Button variant="default" type="submit">
                  Save
                </Button>
              </>
            ) : (
              <>
                <Button
                  variant="outline"
                  type="button"
                  onClick={() => setIsEditing(true)}
                >
                  Edit
                </Button>
                <Button
                  variant="destructive"
                  disabled={deleteTodo.isPending}
                  type="button"
                  onClick={handleDeleteTodo}
                >
                  Delete
                </Button>
              </>
            )}
          </div>
        </div>

        <div className="mt-2">
          {isEditing ? (
            <form.Field name="description">
              {(field) => (
                <Textarea
                  rows={3}
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e.target.value)}
                  placeholder="No Description"
                />
              )}
            </form.Field>
          ) : (
            <p className="text-sm text-muted-foreground">
              {todo.description || 'No Description'}
            </p>
          )}
        </div>
      </form>
    </AppLayout>
  )
}
