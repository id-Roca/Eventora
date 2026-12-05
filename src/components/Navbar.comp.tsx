import { Link } from '@tanstack/react-router'
import { Show, UserButton } from '@clerk/react'

export default function Navbar() {
  return (
    <>
      <nav className="flex justify-between p-4">
        <Link to="/">
          <span>eventora.</span>
        </Link>

        <ul className="flex gap-6">
          <li>
            <Link to="/">Home</Link>
          </li>

          <li>
            <Link to="/events">Events</Link>
          </li>

          <li>
            <Link to="/about">About</Link>
          </li>

          <Show when="signed-out">
            <li>
              <Link to="/signup/$">Register</Link>
            </li>

            <li>
              <Link to="/signin/$">Sign In</Link>
            </li>
          </Show>

          <Show when="signed-in">
            <li>
              <UserButton />
            </li>
          </Show>
        </ul>
      </nav>
    </>
  )
}
