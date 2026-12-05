import { Link } from '@tanstack/react-router'

export default function Footer() {
  return (
    <>
      <footer className="flex justify-between gap-6 px-4 mb-4">
        <div className='px-2'>
          <span>eventora.</span>
          <p>Life happens together.</p>
          <p>
            Shared experiences, meaningful conversations and stronger
            communities.
          </p>
        </div>

        <nav>
          <h4>Explore</h4>
          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/events">Events</Link>
            </li>

            <li>
              <Link to="/about">About us</Link>
            </li>
          </ul>
        </nav>

        <nav>
          <h4>Get involved</h4>
          <ul>
            <li>Join our community</li>
            <li>Volunteering</li>
            <li>Contact</li>
          </ul>
        </nav>
      </footer>
    </>
  )
}
