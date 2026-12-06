import type { IEvent } from '#/types/types'
import { Link } from '@tanstack/react-router'

type EventCardData = Pick<
  IEvent,
  'id' | 'title' | 'date' | 'location' | 'price' | 'image' | 'availableSpots'
>

export default function EventCard({ event }: { event: EventCardData }) {
  const { id, title, image, date, location, price, availableSpots } = event

  return (
    <article className="h-full">
      <Link
        to="/events/$eventId"
        params={{ eventId: id }}
        aria-label={`View event: ${title}`}
        className="block h-full rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue"
      >
        <div className="border border-ink/20 rounded-xl overflow-hidden h-full flex flex-col bg-white hover:shadow-md transition-shadow">
          {image && (
            <img
              src={image}
              alt=""
              loading="lazy"
              className="w-full aspect-[16/10] object-cover"
            />
          )}

          <div className="p-5 flex flex-col gap-3 flex-1">
            <time dateTime={date} className="text-sm font-medium text-copper">
              {new Date(date).toLocaleDateString('en-GB', {
                weekday: 'short',
                day: 'numeric',
                month: 'short',
                year: 'numeric',
              })}
            </time>

            <h3 className="text-2xl font-medium">{title}</h3>

            <p className="text-sm">{location}</p>

            <div className="mt-auto pt-4 border-t border-ink/15 flex flex-wrap items-center justify-between gap-2">
              <span className="font-semibold text-blue">
                {price === 0 ? 'Free' : `${price} €`}
              </span>

              <span className="text-sm">
                {availableSpots === 0
                  ? 'Sold out'
                  : `${availableSpots} spots available`}
              </span>
            </div>
          </div>
        </div>
      </Link>
    </article>
  )
}
