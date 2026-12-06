import { Link } from '@tanstack/react-router'
import { Users, Sparkles, HeartHandshake } from 'lucide-react'

export default function JoinCommunity() {
  return (
    <section
      className="bg-linen px-6 py-16 text-center"
      aria-labelledby="join-community-heading"
    >
      <hr className="border-ink/20 mb-16" />

      <div className="flex flex-col items-center gap-8">
        <p className="text-copper uppercase text-base tracking-wider">
          There's a place for you here
        </p>

        <h2
          className="text-4xl md:text-6xl lg:text-7xl font-normal"
          id="join-community-heading"
        >
          Good things happen
          <span className="block italic text-copper">when we connect.</span>
        </h2>

        <p className="text-lg md:text-xl max-w-3xl">
          Find your people, discover new interests and become part of something
          meaningful.
        </p>

        <ul className="grid grid-cols-1 sm:grid-cols-3 gap-10 w-full max-w-5xl py-6">
          <li className="flex flex-col items-center gap-4">
            <div className="bg-apricot rounded-full p-7">
              <Users className="text-copper size-9" aria-hidden="true" />
            </div>
            <p className="font-medium">Meet new people</p>
          </li>

          <li className="flex flex-col items-center gap-4">
            <div className="bg-apricot rounded-full p-7">
              <Sparkles className="text-copper size-9" aria-hidden="true" />
            </div>
            <p className="font-medium">Discover new passions</p>
          </li>

          <li className="flex flex-col items-center gap-4">
            <div className="bg-apricot rounded-full p-7">
              <HeartHandshake
                className="text-copper size-9"
                aria-hidden="true"
              />
            </div>
            <p className="font-medium">Make a difference</p>
          </li>
        </ul>

        <div className="flex flex-col items-center gap-3">
          <Link
            to="/signup/$"
            className="bg-copper text-white text-lg px-6 py-4 rounded-lg hover:bg-ink transition-colors"
          >
            Join our community →
          </Link>

          <p className="text-base">Free to register. Everyone is welcome.</p>
        </div>
      </div>
    </section>
  )
}
