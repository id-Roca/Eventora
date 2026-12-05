import { createFileRoute, Link } from '@tanstack/react-router'
import { useQuery, useMutation } from '@tanstack/react-query'
import { getEventsById } from '#/api/events'
import EventCard from '#/components/EventCard'
import { useState } from 'react'
import { useUser } from '@clerk/react'
import { createBooking } from '#/api/bookings'

export const Route = createFileRoute('/__authenticated/book/$eventId')({
  component: BookingRoute,
})

function BookingRoute() {
  const { eventId } = Route.useParams()
  const { data, isPending, isError, error } = useQuery({
    queryKey: ['events', eventId],
    queryFn: () => getEventsById(eventId),
  })

  const bookingMutation = useMutation({
    mutationFn: createBooking,
  })
  const { user } = useUser()
  const [count, setCount] = useState(1)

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
        <button onClick={() => setCount((prev) => prev + 1)}> + </button>
        <button onClick={handleDecreaseBtn}> - </button>
      </div>
      <div className="flex flex-col items-center justify-center">
        <button
          type="button"
          onClick={handleBooking}
          disabled={bookingMutation.isPending || bookingMutation.isSuccess}
        >
          {bookingMutation.isPending ? 'Booking...' : 'Confirm booking'}
        </button>

        {bookingMutation.isSuccess && <p>Booking successful!</p>}

        {bookingMutation.isError && <p>{bookingMutation.error.message}</p>}
        <Link to="/events/$eventId" params={{ eventId }}>
          Cancel and return to event
        </Link>
      </div>
    </div>
  )
}
