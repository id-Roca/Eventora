import { Outlet, createFileRoute, Link } from '@tanstack/react-router'
import { UserButton } from '@clerk/react'
import { LayoutDashboard, Ticket, Heart, ArrowLeft } from 'lucide-react'

export const Route = createFileRoute('/__authenticated/dashboard')({
  component: RouteComponent,
})

const navLink =
  'flex items-center gap-3 rounded-md px-4 py-3 hover:bg-blue focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-apricot'

function RouteComponent() {
  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-linen">
      <aside className="bg-ink text-linen p-6 md:w-64 md:shrink-0 flex flex-col gap-8">
        <Link
          to="/"
          aria-label="Eventora home"
          className="font-heading text-3xl font-semibold"
        >
          eventora.
        </Link>

        <nav aria-label="Dashboard navigation">
          <ul className="flex flex-wrap md:flex-col gap-2">
            <li>
              <Link
                to="/dashboard"
                activeOptions={{ exact: true }}
                activeProps={{ className: 'bg-blue' }}
                className={navLink}
              >
                <LayoutDashboard size={20} aria-hidden="true" />
                Overview
              </Link>
            </li>

            <li>
              <Link
                to="/dashboard/bookings"
                activeProps={{ className: 'bg-blue' }}
                className={navLink}
              >
                <Ticket size={20} aria-hidden="true" />
                My bookings
              </Link>
            </li>

            <li>
              <Link
                to="/dashboard/favorites"
                activeProps={{ className: 'bg-blue' }}
                className={navLink}
              >
                <Heart size={20} aria-hidden="true" />
                Favorites
              </Link>
            </li>
          </ul>
        </nav>

        <Link to="/events" className={navLink}>
          <ArrowLeft size={20} aria-hidden="true" />
          Explore events
        </Link>

        <div className="md:mt-auto flex items-center gap-3 border-t border-linen/30 pt-6">
          <UserButton />
          <span>My account</span>
        </div>
      </aside>

      <main className="flex-1 min-w-0 p-6 lg:p-12">
        <Outlet />
      </main>
    </div>
  )
}
