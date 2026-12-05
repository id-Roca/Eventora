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
    <>
      <input
        type="search"
        placeholder="Search events..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <label htmlFor="categories">Filter by category</label>
      <select id="categories" onChange={(e) => setCategory(e.target.value)}>
        <option value="all">All Categories</option>

        {categories.map((categ) => (
          <option key={categ} value={categ}>
            {categ}
          </option>
        ))}
      </select>

      <label htmlFor="sort">Sort by</label>
      <select
        id="sort"
        value={sortBy}
        onChange={(e) => setSortBy(e.target.value)}
      >
        <option value="date-asc">Date: earliest first</option>
        <option value="date-desc">Date: latest first</option>
        <option value="price-desc">Price: highest first</option>
        <option value="price-asc">Price: lowest first</option>
      </select>

      <div className="flex flex-col gap-4">
        {sortedEvents.map((event: IEvent) => (
          <EventCard key={event.id} event={event} />
        ))}

        {filteredEvents.length === 0 && <p>No matching events found.</p>}
      </div>
    </>
  )
}
