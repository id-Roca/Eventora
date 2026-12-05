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
    <article>
      <header>
        {image && <img src={image} alt="" />}
        <h1>{title}</h1>
        <p>{category}</p>
      </header>

      <section>
        <h2>About the event</h2>
        <p>{description}</p>
      </section>

      <section>
        <h2>Event information</h2>

        <dl>
          <dt>Date</dt>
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

          <dt>Location</dt>
          <dd>{location}</dd>

          <dt>Format</dt>
          <dd>{format}</dd>

          <dt>Price</dt>
          <dd>{price === 0 ? 'Free' : `${price} €`}</dd>

          <dt>Capacity</dt>
          <dd>{capacity}</dd>

          <dt>Available spots</dt>
          <dd>{availableSpots}</dd>
        </dl>
      </section>
      <Link to="/book/$eventId" params={{ eventId: id }}>
        <button type="button">Book event</button>
      </Link>
    </article>
  )
}
