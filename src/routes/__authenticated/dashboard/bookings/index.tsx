import { createFileRoute, Link } from '@tanstack/react-router'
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
    <div className="max-w-6xl mx-auto space-y-8">
      <h1 className="text-4xl md:text-5xl font-normal">
        My <span className="italic text-copper">bookings.</span>
      </h1>

      <ul className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {data.map((booking) => {
          const bookedEvent = eventsQuery.data.find(
            (event) => event.id === booking.eventId,
          )

          if (!bookedEvent) {
            return <li key={booking.id}>Event not found</li>
          }

          return (
            <li
              key={booking.id}
              className="bg-white rounded-xl border border-ink/20 overflow-hidden flex flex-col"
            >
              <EventCard event={bookedEvent} />

              <div className="p-5 space-y-4 mt-auto">
                <dl className="flex justify-between gap-4">
                  <div>
                    <dt className="text-sm">Tickets booked</dt>
                    <dd className="text-lg font-semibold">
                      {booking.quantity}
                    </dd>
                  </div>

                  <div>
                    <dt className="text-sm">Total price</dt>
                    <dd className="text-lg font-semibold">
                      {booking.totalPrice} €
                    </dd>
                  </div>
                </dl>

                <button
                  type="button"
                  onClick={() => cancelMutation.mutate(booking)}
                  disabled={cancelMutation.isPending}
                  aria-label={`Cancel my booking for ${bookedEvent.title}`}
                  className="w-full border border-copper text-copper rounded-lg px-4 py-3 hover:bg-copper hover:text-white disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-copper transition-colors"
                >
                  Cancel my booking
                </button>
              </div>
            </li>
          )
        })}
      </ul>

      <div role="status">
        {cancelMutation.isSuccess && (
          <p className="bg-apricot text-ink p-4 rounded-lg">
            Booking successfully cancelled!
          </p>
        )}
      </div>

      {cancelMutation.isError && (
        <p role="alert" className="text-copper">
          {cancelMutation.error.message}
        </p>
      )}
    </div>
  )
}
