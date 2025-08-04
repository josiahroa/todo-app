import { createFileRoute, redirect } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: App,
  beforeLoad: () => {
    throw redirect({ to: '/todos', search: { status: 'all' }, replace: true })
  },
})

function App() {
  return <div></div>
}
