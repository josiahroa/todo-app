import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { useForm } from '@tanstack/react-form'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import axios from 'axios'
import { Loader2 } from 'lucide-react'

interface NewTodoProps {
  setOpenDialog: (open: boolean) => void
}

export default function NewTodo({ setOpenDialog }: NewTodoProps) {
  const form = useForm({
    defaultValues: {
      title: '',
      description: '',
    },
    onSubmit: async (values) => {
      try {
        await createNewTodo.mutateAsync(values.value)
        await queryClient.invalidateQueries({ queryKey: ['todos'] })
        form.reset()
      } catch (error) {
        console.error('Error adding new todo', error)
      } finally {
        setOpenDialog(false)
      }
    },
  })
  const queryClient = useQueryClient()

  const createNewTodo = useMutation({
    mutationFn: (todo: { title: string; description: string }) => {
      console.log('Adding new todo', todo)
      return axios.post(`http://localhost:3000/todos`, {
        title: todo.title,
        description: todo.description,
      })
    },
  })

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        form.handleSubmit()
      }}
    >
      <div className="flex flex-col mb-2">
        <form.Field name="title">
          {(field) => (
            <Input
              type="text"
              placeholder="Add a title..."
              value={field.state.value}
              onChange={(e) => field.handleChange(e.target.value)}
            />
          )}
        </form.Field>
      </div>
      <div className="flex flex-col mb-2">
        <form.Field name="description">
          {(field) => (
            <Textarea
              rows={3}
              placeholder="Add a description..."
              value={field.state.value}
              onChange={(e) => field.handleChange(e.target.value)}
            />
          )}
        </form.Field>
      </div>
      <div className="flex justify-end">
        <form.Subscribe>
          {(state) => (
            <Button
              type="submit"
              disabled={createNewTodo.isPending || !state.values.title.trim()}
            >
              {createNewTodo.isPending ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Adding...
                </>
              ) : (
                'Add'
              )}
            </Button>
          )}
        </form.Subscribe>
      </div>
    </form>
  )
}
