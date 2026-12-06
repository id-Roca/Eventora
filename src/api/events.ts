import type { IEvent } from '../types/types'

export async function getEvents(): Promise<IEvent[]> {
  const response = await fetch('http://localhost:5000/events')
  if (!response.ok) {
    throw new Error('Failed to fetch events.')
  }

  return response.json()
}

export async function getEventsById(id: string): Promise<IEvent> {
  const response = await fetch(`http://localhost:5000/events/${id}`)
  if (!response.ok) {
    throw new Error('Failed to fetch event.')
  }
  return response.json()
}

export async function updateAvailableSpots(
  id: string,
  availableSpots: number,
): Promise<IEvent> {
  const response = await fetch(`http://localhost:5000/events/${id}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ availableSpots }),
  })

  if (!response.ok) {
    throw new Error('Failed to update available spots')
  }

  return response.json()
}
