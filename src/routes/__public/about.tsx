import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/__public/about')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/__public/about"!</div>
}
