# Eventora – Event Management Platform

**Life happens together.**

Eventora is a community-oriented event management platform designed to bring people together through shared experiences, meaningful conversations and common interests.

The application was developed as part of a three-day React and TypeScript project at the Digital Career Institute.

## Implemented features

- Public event overview with search, category filtering and sorting by date and price.
- Dynamic event detail pages.
- User registration and authentication with Clerk.
- Protected routes and automatic redirection to sign-in.
- Event booking with adjustable ticket quantities.
- Prevention of duplicate bookings and overbooking through client-side validation.
- Personal dashboard for viewing and cancelling bookings.
- Automatic updates of available spots after bookings and cancellations.
- Loading, error, empty and success states.
- Responsive design, reusable components and accessibility considerations.

## Tech stack

- React & TypeScript
- Vite
- Tailwind CSS
- Clerk
- TanStack Router
- TanStack Query
- JSON Server (mock REST API)
- Lucide React

## Getting started

Install the dependencies:

```bash
npm install
```

Create a `.env.local` file in the project root and configure your Clerk credentials:

```env
VITE_CLERK_PUBLISHABLE_KEY=your_publishable_key
VITE_CLERK_SIGN_IN_URL=/signin
VITE_CLERK_SIGN_UP_URL=/signup
```

Start the development server:

```bash
npm run dev
```

In a separate terminal, start the mock REST API:

```bash
npm run cuteness
```

The application runs on `localhost:3000` and the API on `localhost:5000`.

## Next steps

The main planned feature is **favorites management**, allowing authenticated users to save and remove events from their personal favorites collection.

This can be implemented by:

- Using the existing `favorites` collection in `db.json` to store user and event IDs.
- Creating GET, POST and DELETE API functions.
- Using TanStack Query to fetch, modify and synchronize favorites.
- Using React Context to manage shared client-side UI state, such as favorites display preferences.
- Adding a favorite button to event cards and displaying saved events in the dashboard.

Further improvements include completing the individual booking detail pages and separating upcoming and past bookings.

## Project scope

Eventora is an educational MVP. It uses a mock REST API and client-side business logic. A production version would require server-side authorization, validation and secure database operations.