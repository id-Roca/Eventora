import { Link } from '@tanstack/react-router'

export default function Footer() {
  const footerLink =
    'hover:text-apricot hover:underline transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-apricot'

  return (
    <footer className="bg-ink text-linen px-6 py-10">
      <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr] gap-10">
        <div className="flex flex-col gap-3">
          <Link
            to="/"
            aria-label="Eventora home"
            className={`font-heading text-3xl font-semibold self-start ${footerLink}`}
          >
            eventora.
          </Link>

          <p className="font-heading text-xl italic text-copper">
            Life happens together.
          </p>

          <p className="max-w-sm">
            Shared experiences, meaningful conversations and stronger
            communities.
          </p>
        </div>

        <nav aria-labelledby="footer-explore">
          <h2 id="footer-explore" className="text-xl mb-4">
            Explore
          </h2>

          <ul className="flex flex-col gap-3">
            <li>
              <Link to="/" className={footerLink}>
                Home
              </Link>
            </li>

            <li>
              <Link to="/events" className={footerLink}>
                Events
              </Link>
            </li>

            <li>
              <Link to="/about" className={footerLink}>
                About us
              </Link>
            </li>
          </ul>
        </nav>

        <section aria-labelledby="footer-involvement">
          <h2 id="footer-involvement" className="text-xl mb-4">
            Get involved
          </h2>

          <ul className="flex flex-col gap-3">
            <li>
              <Link to="/signup/$" className={footerLink}>
                Join our community
              </Link>
            </li>
            <li>Volunteering</li>
            <li>Contact</li>
          </ul>
        </section>
      </div>

      <div className="border-t border-ink/20 mt-10 pt-5 text-sm">
        <p>© {new Date().getFullYear()} Eventora.</p>
      </div>
    </footer>
  )
}
