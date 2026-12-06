import { createFileRoute } from '@tanstack/react-router'
import { useQuery } from '@tanstack/react-query'
import { getEvents } from '#/api/events'
import EventCard from '#/components/EventCard'
import type { IEvent } from '#/types/types'
import { useState } from 'react'

export const Route = createFileRoute('/__public/events/')({
  component: EventRoute,
})

function EventRoute() {
  const { data, isPending, isError, error } = useQuery({
    queryKey: ['events'],
    queryFn: getEvents,
  })

  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('all')
  const [sortBy, setSortBy] = useState('date-asc')

  if (isPending) {
    return <p>Loading events...</p>
  }

  if (isError) {
    return <p>{error.message}</p>
  }

  if (data.length === 0) {
    return <p>No events found.</p>
  }

  const categories = [...new Set(data.map((event) => event.category))]

  const filteredEvents = data.filter((event) => {
    const matchesCategory = category === 'all' || event.category === category
    const matchesSearch = event.title
      .toLowerCase()
      .includes(search.toLowerCase())

    return matchesSearch && matchesCategory
  })

  const sortedEvents = [...filteredEvents].sort((a, b) => {
    if (sortBy === 'date-asc') {
      return new Date(a.date).getTime() - new Date(b.date).getTime()
    }

    if (sortBy === 'date-desc') {
      return new Date(b.date).getTime() - new Date(a.date).getTime()
    }

    if (sortBy === 'price-asc') {
      return a.price - b.price
    }

    if (sortBy === 'price-desc') {
      return b.price - a.price
    }

    return 0
  })

  return (
    <section className="max-w-[1440px] mx-auto px-6 py-12">
      <header className="mb-10">
        <h1 className="text-4xl md:text-6xl font-normal">
          Explore <span className="italic text-copper">events.</span>
        </h1>
        <p className="mt-4 text-lg">
          Find meaningful experiences and connect with your community.
        </p>
      </header>

      <div
        role="group"
        aria-label="Filter and sort events"
        className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-8 border-b border-ink/20"
      >
        <div className="flex flex-col gap-2">
          <label htmlFor="search" className="font-medium">
            Search events
          </label>
          <input
            id="search"
            type="search"
            placeholder="Search by event name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border border-ink/50 rounded-lg px-4 py-3 bg-white focus-visible:outline-2 focus-visible:outline-blue"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="categories" className="font-medium">
            Filter by category
          </label>
          <select
            id="categories"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full border border-ink/50 rounded-lg px-4 py-3 bg-white focus-visible:outline-2 focus-visible:outline-blue"
          >
            <option value="all">All categories</option>

            {categories.map((categ) => (
              <option key={categ} value={categ}>
                {categ}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="sort" className="font-medium">
            Sort by
          </label>
          <select
            id="sort"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="w-full border border-ink/50 rounded-lg px-4 py-3 bg-white focus-visible:outline-2 focus-visible:outline-blue"
          >
            <option value="date-asc">Date: earliest first</option>
            <option value="date-desc">Date: latest first</option>
            <option value="price-desc">Price: highest first</option>
            <option value="price-asc">Price: lowest first</option>
          </select>
        </div>
      </div>

      <section aria-labelledby="events-heading" className="mt-8">
        <h2 id="events-heading" className="sr-only">
          Available events
        </h2>

        <p role="status" className="mb-6">
          {sortedEvents.length === 0
            ? 'No matching events found.'
            : `${sortedEvents.length} events found`}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedEvents.map((event: IEvent) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </section>
    </section>
  )
}
