import type { IBooking } from '#/types/types'

export async function createBooking(
  booking: Omit<IBooking, 'id'>,
): Promise<IBooking[]> {
  const response = await fetch('http://localhost:5000/bookings', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json,',
    },
    body: JSON.stringify(booking),
  })

  if (!response.ok) {
    throw new Error('Failed to create booking')
  }
  return response.json()
}

export async function getBookingByUserId(userId: string): Promise<IBooking[]> {
  const response = await fetch(
    `http://localhost:5000/bookings?userId=${userId}`,
  )

  if (!response.ok) {
    throw new Error('Failed to fetch bookings')
  }
  return response.json()
}

export async function deleteBooking(id: string): Promise<void> {
const response = await fetch(`http://localhost:5000/bookings/${id}`, {
  method: "DELETE",
})
if(!response.ok){
  throw new Error("Failed to cancel booking")
}

}