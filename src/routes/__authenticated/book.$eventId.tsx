import { createFileRoute, Link } from '@tanstack/react-router'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getEventsById, updateAvailableSpots } from '#/api/events'
import EventCard from '#/components/EventCard'
import { useState } from 'react'
import { useUser } from '@clerk/react'
import { createBooking, getBookingByUserId } from '#/api/bookings'
import type { IBooking } from '#/types/types'

export const Route = createFileRoute('/__authenticated/book/$eventId')({
  component: BookingRoute,
})

function BookingRoute() {
  const { eventId } = Route.useParams()
  const { data, isPending, isError, error } = useQuery({
    queryKey: ['events', eventId],
    queryFn: () => getEventsById(eventId),
  })
  const queryClient = useQueryClient()
  const { user } = useUser()
  const [count, setCount] = useState(1)

  const bookingMutation = useMutation({
    mutationFn: async (booking: Omit<IBooking, 'id'>) => {
      const event = await getEventsById(booking.eventId)

      if (booking.quantity < 1 || booking.quantity > event.availableSpots) {
        throw new Error('Not enough available spots')
      }

      const existingBookings = await getBookingByUserId(booking.userId)

      const alreadyBooked = existingBookings.some(
        (existingBooking) => existingBooking.eventId === booking.eventId,
      )

      if (alreadyBooked) {
        throw new Error('You have already booked this event')
      }

      const newBooking = await createBooking(booking)
      await updateAvailableSpots(
        booking.eventId,
        event.availableSpots - booking.quantity,
      )
      return newBooking
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ['events'],
      })

      await queryClient.invalidateQueries({
        queryKey: ['bookings'],
      })
    },
  })

  const handleDecreaseBtn = () => {
    setCount((prev) => Math.max(1, prev - 1))
  }

  if (isPending) {
    return <p>Loading...</p>
  }

  if (isError) {
    return <p> {error.message} </p>
  }
  const handleBooking = () => {
    if (!user) return
    bookingMutation.mutate({
      userId: user.id,
      eventId: eventId,
      quantity: count,
      totalPrice: data.price * count,
      bookedAt: new Date().toISOString(),
    })
  }

  return (
    <main className="min-h-screen bg-linen px-6 py-10 md:py-16">
      <div className="max-w-5xl mx-auto space-y-8">
        <Link
          to="/events/$eventId"
          params={{ eventId }}
          className="inline-block text-blue hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue"
        >
          ← Back to event
        </Link>

        <header className="space-y-3">
          <h1 className="text-4xl md:text-5xl font-normal">
            Confirm your <span className="italic text-copper">booking.</span>
          </h1>

          <p className="text-lg">You're one step closer to a new experience.</p>
        </header>

        <div className="grid md:grid-cols-2 gap-8 items-start">
          <div className="max-w-md w-full mx-auto">
            <EventCard event={data} />
          </div>

          <section
            aria-labelledby="booking-summary"
            className="bg-white rounded-xl border border-ink/20 p-6 md:p-8 space-y-6"
          >
            <h2 id="booking-summary" className="text-2xl">
              Booking summary
            </h2>

            <fieldset
              disabled={
                bookingMutation.isPending ||
                bookingMutation.isSuccess ||
                data.availableSpots === 0
              }
            >
              <legend className="font-medium mb-4">Ticket quantity</legend>

              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={handleDecreaseBtn}
                  disabled={count <= 1}
                  aria-label="Decrease ticket quantity"
                  className="size-12 border border-blue rounded-lg text-blue text-2xl hover:bg-blue hover:text-white disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue"
                >
                  −
                </button>

                <output
                  aria-live="polite"
                  aria-label="Ticket quantity"
                  className="text-2xl font-medium"
                >
                  {count}
                </output>

                <button
                  type="button"
                  onClick={() => setCount((prev) => prev + 1)}
                  disabled={count >= data.availableSpots}
                  aria-label="Increase ticket quantity"
                  className="size-12 border border-blue rounded-lg text-blue text-2xl hover:bg-blue hover:text-white disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue"
                >
                  +
                </button>
              </div>
            </fieldset>

            <dl className="border-t border-ink/20 pt-6 space-y-4">
              <div className="flex justify-between gap-4">
                <dt>Price per ticket</dt>
                <dd>{data.price === 0 ? 'Free' : `${data.price} €`}</dd>
              </div>

              <div className="flex justify-between items-center gap-4">
                <dt className="font-medium text-lg">Total price</dt>
                <dd className="text-2xl font-semibold text-blue">
                  {data.price === 0
                    ? 'Free'
                    : `${(data.price * count).toFixed(2)} €`}
                </dd>
              </div>
            </dl>

            <div className="flex flex-col gap-4">
              {!bookingMutation.isSuccess && (
                <button
                  type="button"
                  onClick={handleBooking}
                  disabled={
                    !user ||
                    bookingMutation.isPending ||
                    data.availableSpots === 0 ||
                    count > data.availableSpots ||
                    count < 1
                  }
                  className="w-full bg-blue text-white text-lg px-6 py-4 rounded-lg hover:bg-ink disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue transition-colors"
                >
                  {bookingMutation.isPending
                    ? 'Booking...'
                    : 'Confirm booking →'}
                </button>
              )}

              <div role="status">
                {bookingMutation.isSuccess && (
                  <p className="bg-apricot text-ink rounded-lg p-4">
                    Booking successful! We look forward to seeing you.
                  </p>
                )}
              </div>

              {!bookingMutation.isSuccess && data.availableSpots === 0 && (
                <p className="text-copper font-medium">
                  This event is sold out.
                </p>
              )}

              {bookingMutation.isError && (
                <p
                  role="alert"
                  className="border border-copper text-copper rounded-lg p-4"
                >
                  {bookingMutation.error.message}
                </p>
              )}

              {bookingMutation.isSuccess ? (
                <Link
                  to="/dashboard/bookings"
                  className="bg-blue text-white text-center px-6 py-4 rounded-lg hover:bg-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue"
                >
                  View my bookings →
                </Link>
              ) : (
                <Link
                  to="/events/$eventId"
                  params={{ eventId }}
                  className="text-center text-blue underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue"
                >
                  Cancel and return to event
                </Link>
              )}
            </div>
          </section>
        </div>
      </div>
    </main>
  )
}
