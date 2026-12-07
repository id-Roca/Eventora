import { createFileRoute, Link } from '@tanstack/react-router'
import { useUser } from '@clerk/react'
import { Ticket, Heart } from 'lucide-react'

export const Route = createFileRoute('/__authenticated/dashboard/')({
  component: RouteComponent,
})

function RouteComponent() {
  const { user } = useUser()

  return (
    <div className="max-w-6xl mx-auto flex flex-col gap-10">
      <header className="space-y-4">
        <h1 className="text-4xl md:text-5xl font-normal">
          Welcome back{user?.firstName ? `, ${user.firstName}` : ''}!
        </h1>

        <p className="font-heading italic text-copper text-2xl">
          Life happens together.
        </p>

        <p className="text-lg">
          Manage your bookings and discover your next experience.
        </p>
      </header>

      <div className="grid sm:grid-cols-2 gap-6">
        <Link
          to="/dashboard/bookings"
          className="bg-white border border-ink/20 rounded-xl p-8 flex flex-col gap-4 hover:border-blue focus-visible:outline-2 focus-visible:outline-blue"
        >
          <Ticket
            className="size-8 text-blue"
            aria-hidden="true"
          />
          <h2 className="text-2xl">My bookings</h2>
          <p>View your upcoming and past events.</p>
          <span className="text-blue font-medium">
            Manage bookings →
          </span>
        </Link>

        <Link
          to="/dashboard/favorites"
          className="bg-white border border-ink/20 rounded-xl p-8 flex flex-col gap-4 hover:border-blue focus-visible:outline-2 focus-visible:outline-blue"
        >
          <Heart
            className="size-8 text-copper"
            aria-hidden="true"
          />
          <h2 className="text-2xl">Favorites</h2>
          <p>Rediscover the events you have saved.</p>
          <span className="text-blue font-medium">
            View favorites →
          </span>
        </Link>
      </div>

      <section className="bg-apricot rounded-xl p-8 space-y-4">
        <h2 className="text-3xl font-normal">
          Your next experience awaits.
        </h2>

        <p>
          Meet new people, discover new interests and make meaningful
          connections.
        </p>

        <Link
          to="/events"
          className="inline-block bg-blue text-white px-6 py-4 rounded-lg hover:bg-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        >
          Explore events →
        </Link>
      </section>
    </div>
  )
}