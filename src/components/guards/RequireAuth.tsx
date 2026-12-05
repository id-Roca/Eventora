import { useUser, RedirectToSignIn } from '@clerk/react'
import type { ReactNode } from 'react'

type TRequireAuth = {
  children: ReactNode
}

export function RequireAuth({ children }: TRequireAuth) {
  const { isSignedIn, isLoaded } = useUser()

  if (!isLoaded) {
    return <p>Checking authentication...</p>
  }

  if (!isSignedIn) {
    return <RedirectToSignIn />
  }

  return children
}