import { SignIn } from '@clerk/react'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/__public/signin/$')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div className="flex items-center justify-center min-h-[75vh] px-4 py-12">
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
