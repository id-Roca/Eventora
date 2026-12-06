import type { IEvent } from '#/types/types'
import { Link } from '@tanstack/react-router'

export default function EventDetails({ event }: { event: IEvent }) {
  const {
    id,
    title,
    description,
    category,
    image,
    date,
    location,
    price,
    capacity,
    availableSpots,
    format,
  } = event
  return (
    <article className="flex flex-col gap-10">
      <header className="text-center flex flex-col items-center gap-4">
        <p className="text-copper font-medium uppercase tracking-wider">
          {category}
        </p>

        <h1 className="text-4xl md:text-5xl lg:text-6xl font-normal max-w-4xl">
          {title}
        </h1>

        {image && (
          <img
            src={image}
            alt=""
            className="w-full max-w-[560px] aspect-[3/2] object-cover rounded-xl mt-4"
          />
        )}
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-12 max-w-5xl mx-auto w-full">
        <section aria-labelledby="about-event">
          <h2 id="about-event" className="text-3xl font-normal mb-6">
            About the <span className="italic text-copper">event.</span>
          </h2>

          <p className="text-lg leading-relaxed">{description}</p>
        </section>

        <section
          aria-labelledby="event-information"
          className="bg-white rounded-xl border border-ink/20 p-6"
        >
          <h2 id="event-information" className="text-2xl font-medium mb-6">
            Event information
          </h2>

          <dl className="flex flex-col gap-4">
            <div>
              <dt className="font-semibold">Date</dt>
              <dd>
                <time dateTime={date}>
                  {new Date(date).toLocaleDateString('en-GB', {
                    weekday: 'long',
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric',
                  })}
                </time>
              </dd>
            </div>

            <div>
              <dt className="font-semibold">Location</dt>
              <dd>{location}</dd>
            </div>

            <div>
              <dt className="font-semibold">Format</dt>
              <dd className="capitalize">{format}</dd>
            </div>

            <div>
              <dt className="font-semibold">Price</dt>
              <dd>{price === 0 ? 'Free' : `${price} €`}</dd>
            </div>

            <div>
              <dt className="font-semibold">Capacity</dt>
              <dd>{capacity}</dd>
            </div>

            <div>
              <dt className="font-semibold">Available spots</dt>
              <dd>{availableSpots === 0 ? 'Sold out' : availableSpots}</dd>
            </div>
          </dl>

          {availableSpots > 0 ? (
            <Link
              to="/book/$eventId"
              params={{ eventId: id }}
              className="block text-center bg-blue text-white text-lg px-6 py-4 rounded-lg mt-8 hover:bg-ink transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue"
            >
              Book event →
            </Link>
          ) : (
            <p className="mt-8 font-semibold">This event is fully booked.</p>
          )}
        </section>
      </div>
    </article>
  )
}
