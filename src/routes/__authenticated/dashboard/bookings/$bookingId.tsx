import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/__authenticated/dashboard/bookings/$bookingId')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/__authenticated/bookings/$bookingId"!</div>
}
