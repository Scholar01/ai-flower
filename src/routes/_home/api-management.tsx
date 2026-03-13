import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_home/api-management')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/_home/api-management"!</div>
}
