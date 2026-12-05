import { createFileRoute } from '@tanstack/react-router'
import { useQuery } from '@tanstack/react-query'
import { getEventsById, getEvents } from '#/api/events'
import EventDetails from '#/components/EventDetails'
import EventCard from '#/components/EventCard'

export const Route = createFileRoute('/__public/events/$eventId')({
  component: RouteComponent,
})

function RouteComponent() {
  const { eventId } = Route.useParams()

  const { data, isPending, isError, error,  } = useQuery({
    queryKey: ['events', eventId],
    queryFn: () => getEventsById(eventId),
  })

  const { data: events } = useQuery({
    queryKey: ['events'],
    queryFn: getEvents,
  })
  if (isPending) {
    return <p>Loading event...</p>
  }

  if (isError) {
    return <p> {error.message} </p>
  }

  return (
    <>
      <div>Hello {eventId}!</div>
      <EventDetails event={data} />

      <div className="flex flex-row gap-4 overflow-x-auto items-stretch">
        {events
          ?.filter((event) => event.id !== eventId)
          .map((event) => (
            <div key={event.id} className="w-56 shrink-0">
              <EventCard event={event} />
            </div>
          ))}
      </div>
    </>
  )
}
