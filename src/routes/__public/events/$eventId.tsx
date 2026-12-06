import { createFileRoute, Link } from '@tanstack/react-router'
import { useQuery } from '@tanstack/react-query'
import { getEventsById, getEvents } from '#/api/events'
import EventDetails from '#/components/EventDetails'
import EventCard from '#/components/EventCard'

export const Route = createFileRoute('/__public/events/$eventId')({
  component: RouteComponent,
})

function RouteComponent() {
  const { eventId } = Route.useParams()

  const { data, isPending, isError, error } = useQuery({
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
    <div className="max-w-7xl mx-auto px-6 py-10">
      <Link
        to="/events"
        className="inline-block mb-8 text-blue hover:underline focus-visible:outline-2 focus-visible:outline-offset-4"
      >
        ← Back to events
      </Link>

      <EventDetails event={data} />

      <section
        aria-labelledby="more-events-heading"
        className="mt-16 pt-10 border-t border-ink/20"
      >
        <h2
          id="more-events-heading"
          className="text-3xl md:text-4xl font-normal mb-8"
        >
          More to <span className="italic text-copper">explore.</span>
        </h2>

        <ul
          aria-label="More events"
          tabIndex={0}
          className="flex gap-6 overflow-x-auto items-stretch pb-6 px-1 pt-1 snap-x snap-mandatory focus-visible:outline-2 focus-visible:outline-blue"
        >
          {events
            ?.filter((event) => event.id !== eventId)
            .map((event) => (
              <li key={event.id} className="w-72 sm:w-80 shrink-0 snap-start">
                <EventCard event={event} />
              </li>
            ))}
        </ul>
      </section>
    </div>
  )
}
