import { Link } from '@tanstack/react-router'

export default function Hero() {
  return (
    <section className="grid lg:grid-cols-2  items-center gap-4 max-w-full mx-auto px-6 py-8">
      <div className="flex flex-col items-center text-center gap-6">
        <h1 className="text-6xl lg:text-7xl xl:text-8xl font-normal mt-4">
          Life happens
          <span className="block italic text-copper">together.</span>
        </h1>

        <p className="text-xl max-w-md">
          Discover meaningful experiences, meet new people and share what
          matters to you.
        </p>

        <Link
          to="/events"
          className="bg-blue text-white text-lg px-6 py-4 rounded-lg hover:bg-copper transition-colors"
        >
          Explore events →
        </Link>
      </div>

      <img
        src="/images/brand/hero/hero2.webp"
        alt="People gathering outdoors beneath string lights"
        className="w-full aspect-[1/1] h-[80vh] hidden sm:block object-cover rounded-lg"
      />
    </section>
  )
}
