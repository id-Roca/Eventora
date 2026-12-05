import { RequireAuth } from '#/components/guards/RequireAuth'
import { createFileRoute, Outlet } from '@tanstack/react-router'

export const Route = createFileRoute('/__authenticated')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <RequireAuth>
      <Outlet />
    </RequireAuth>
  )
}