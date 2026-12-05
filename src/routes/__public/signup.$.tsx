import { SignUp } from '@clerk/react'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/__public/signup/$')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div>
      <SignUp
      routing='path'
        path="/signup"
        signInUrl="/signin"
        fallbackRedirectUrl={'/dashboard'}
        signInFallbackRedirectUrl={'/dashboard'}
        fallback={<p>Loading...</p>}
      ></SignUp>
    </div>
  )
}
