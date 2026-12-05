import type { IBooking } from "#/types/types";

export async function createBooking(booking: Omit<IBooking, "id">): Promise<IBooking[]>{
const response = await fetch('http://localhost:5000/bookings', {
    method: "POST",
    headers: {
        "Content-Type": "application/json,"
    },
    body: JSON.stringify(booking)
})

if (!response.ok){
    throw new Error("Failed to create booking")
}
return response.json()
}