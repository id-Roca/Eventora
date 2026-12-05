import { SignIn } from '@clerk/react'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/__public/signin/$')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div>
      <SignIn
        routing="path"
        path="/signin"
        signUpUrl="/signup"
        fallbackRedirectUrl={'/dashboard'}
        signUpFallbackRedirectUrl={'/dashboard'}
        fallback={<p>Loading...</p>}
      />
    </div>
  )
}
