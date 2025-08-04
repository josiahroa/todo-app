import List from './list'
import Filter from './filter'
import NewTodo from './new-todo'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Button } from '../ui/button'
import { useState } from 'react'
import AppLayout from '../layouts/app-layout'

function ControlLayout({ children }: { children: React.ReactNode }) {
  return <div className="flex flex-row justify-between">{children}</div>
}

export default function TodoList() {
  const [openDialog, setOpenDialog] = useState(false)

  return (
    <AppLayout>
      <ControlLayout>
        <Filter />
        <Dialog open={openDialog} onOpenChange={setOpenDialog}>
          <DialogTrigger asChild>
            <Button>Add Todo</Button>
          </DialogTrigger>
          <DialogContent className="border border-border">
            <DialogHeader>
              <DialogTitle>Add Todo</DialogTitle>
            </DialogHeader>
            <NewTodo setOpenDialog={setOpenDialog} />
          </DialogContent>
        </Dialog>
      </ControlLayout>
      <List />
    </AppLayout>
  )
}
