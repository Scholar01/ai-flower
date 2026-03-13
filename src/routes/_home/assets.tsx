import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_home/assets')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/_home/assets"!</div>
}
