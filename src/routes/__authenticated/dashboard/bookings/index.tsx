import { createFileRoute } from '@tanstack/react-router'
import { useUser } from '@clerk/react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getBookingByUserId, deleteBooking } from '#/api/bookings'
import EventCard from '#/components/EventCard'
import { getEvents, getEventsById, updateAvailableSpots } from '#/api/events'
import type { IBooking } from '#/types/types'

export const Route = createFileRoute('/__authenticated/dashboard/bookings/')({
  component: BookingsOverview,
})

function BookingsOverview() {
  const { user } = useUser()
  let userId = ''

  if (user) {
    userId = user.id
  }
  const { data, isPending, isError, error } = useQuery({
    queryKey: ['bookings', userId],
    queryFn: () => getBookingByUserId(userId),
    enabled: userId !== '',
  })

  const eventsQuery = useQuery({
    queryKey: ['events'],
    queryFn: getEvents,
  })
  const queryClient = useQueryClient()

  const cancelMutation = useMutation({
    mutationFn: async (booking: IBooking) => {
      const event = await getEventsById(booking.eventId)
      await deleteBooking(booking.id)
      await updateAvailableSpots(
        booking.eventId,
        event.availableSpots + booking.quantity,
      )
    },

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ['bookings', userId],
      })
      await queryClient.invalidateQueries({
        queryKey: ['events'],
      })
    },
  })

  if (isPending || eventsQuery.isPending) {
    return <p>Loading dashboard...</p>
  }

  if (isError) {
    return <p> {error.message} </p>
  }

  if (eventsQuery.isError) {
    return <p>{eventsQuery.error.message}</p>
  }

  if (data.length === 0) {
    return <p>You have no bookings yet.</p>
  }

  return (
    <div>
      <h1>My bookings</h1>

      {data.map((booking) => {
        const bookedEvent = eventsQuery.data.find(
          (event) => event.id === booking.eventId,
        )

        if (!bookedEvent) {
          return <p key={booking.id}>Event not found</p>
        }

        return (
          <div key={booking.id}>
            <EventCard event={bookedEvent} />
            <p>Tickets booked: {booking.quantity}</p>
            <p>Total price: {booking.totalPrice} €</p>
            <button
              onClick={() => {
                cancelMutation.mutate(booking)
              }}
              disabled={cancelMutation.isPending}
            >
              {' '}
              Cancel my booking
            </button>

            {cancelMutation.isSuccess && <p>Booking successfully cancelled!</p>}

            {cancelMutation.isError && <p>{cancelMutation.error.message}</p>}
          </div>
        )
      })}
    </div>
  )
}
