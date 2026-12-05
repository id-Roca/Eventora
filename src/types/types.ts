export interface IEvent {
  id: string;
  title: string;
  description: string;
  category: string;
  image: string;
  date: string;
  location: string;
  price: number;
  capacity: number;
  availableSpots: number;
  format: "online" | "in-person";
}

export interface IBooking {
  id: string
  userId: string
  eventId: string
  quantity: number
  totalPrice: number
  bookedAt: string
}