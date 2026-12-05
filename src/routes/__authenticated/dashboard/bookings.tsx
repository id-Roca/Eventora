import { Outlet, createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/__authenticated/dashboard/bookings')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <>
      <div>Hello "/__authenticated/bookings"!</div>
    <Outlet />
    </>
  )
}
