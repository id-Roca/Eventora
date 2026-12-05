import type { IEvent } from '#/types/types'
import { Link } from '@tanstack/react-router'

type EventCardData = Pick<
  IEvent,
  'id' | 'title' | 'date' | 'location' | 'price' | 'image' | 'availableSpots'
>

export default function EventCard({ event }: { event: EventCardData }) {
  const { id, title, image, date, location, price, availableSpots } = event
  return (
    <>
      <Link
        to="/events/$eventId"
        params={{ eventId: id }}
        className="block h-full"
      >
        <article className="border rounded-lg h-full p-4 flex flex-col gap-2">
          {image && <img src={image} alt="" />}
          <h3>{title}</h3>
          <p> {location} </p>
          <div className="flex flex-wrap justify-between gap-2">
            <time dateTime={date}>
              {new Date(date).toLocaleDateString('en-GB', {
                weekday: 'short',
                day: 'numeric',
                month: 'short',
                year: 'numeric',
              })}
            </time>

            <span> {price === 0 ? 'free' : `${price} €`} </span>
            <span> Available spots: {availableSpots} </span>
          </div>
        </article>
      </Link>
    </>
  )
}
