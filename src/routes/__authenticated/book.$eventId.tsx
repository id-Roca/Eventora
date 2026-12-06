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

      const existingBookings = await getBookingByUserId(
        booking.userId
      )

      const alreadyBooked = existingBookings.some((existingBooking)=> existingBooking.eventId === booking.eventId)

      if(alreadyBooked){
        throw new Error("You have already booked this event")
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
    },
  })

  const handleDecreaseBtn = () => {
    setCount((prev) => prev - 1)
    if (count <= 1) {
      setCount(1)
    }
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
    <div>
      <h1>Confirm your booking</h1>
      <EventCard event={data}></EventCard>

      <p>
        Ticket quantity: <span> {count} </span>
      </p>
      <div className="flex gap-4 ml-4">
        <button
          onClick={() => setCount((prev) => prev + 1)}
          disabled={count >= data.availableSpots}
        >
          {' '}
          +{' '}
        </button>

        <button onClick={handleDecreaseBtn}> - </button>
      </div>
      <div className="flex flex-col items-center justify-center">
        <button
          type="button"
          onClick={handleBooking}
          disabled={
            bookingMutation.isPending ||
            bookingMutation.isSuccess ||
            data.availableSpots === 0 ||
            count > data.availableSpots ||
            count < 1
          }
        >
          {bookingMutation.isPending ? 'Booking...' : 'Confirm booking'}
        </button>

        {bookingMutation.isSuccess && <p>Booking successful!</p>}

        {data.availableSpots === 0 && <p>This event is sold out.</p>}

        {bookingMutation.isError && <p>{bookingMutation.error.message}</p>}
        <Link to="/events/$eventId" params={{ eventId }}>
          Cancel and return to event
        </Link>
      </div>
    </div>
  )
}
