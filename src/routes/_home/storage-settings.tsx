import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_home/storage-settings')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/_home/storage-settings"!</div>
}
