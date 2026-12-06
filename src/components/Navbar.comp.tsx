import { Link } from '@tanstack/react-router'
import { Show, UserButton } from '@clerk/react'

export default function Navbar() {
  const navLink =
    'hover:text-copper transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue'

  return (
    <header className="bg-linen border-b border-ink/20">
      <nav
        aria-label="Main navigation"
        className="flex flex-wrap items-center justify-between gap-4 px-6 py-5"
      >
        <Link
          to="/"
          aria-label="Eventora home"
          className={`font-heading text-3xl font-semibold ${navLink}`}
        >
          eventora.
        </Link>

        <ul className="flex flex-wrap items-center gap-4 md:gap-8">


          <li>
            <Link to="/events" className={navLink}>
              Events
            </Link>
          </li>

          <li>
            <Link to="/about" className={navLink}>
              About
            </Link>
          </li>

          <Show when="signed-out">
            <li>
              <Link
                to="/signup/$"
                className="inline-block bg-blue text-white px-5 py-2 rounded-lg hover:bg-ink transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue"
              >
                Register
              </Link>
            </li>

            <li>
              <Link to="/signin/$" className={navLink}>
                Sign In
              </Link>
            </li>
          </Show>

          <Show when="signed-in">
            <li>
              <UserButton />
            </li>
          </Show>
        </ul>
      </nav>
    </header>
  )
}
