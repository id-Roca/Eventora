import ReactDOM from 'react-dom/client'
import { RouterProvider } from '@tanstack/react-router'
import { getRouter } from './router'
import { ClerkProvider } from '@clerk/react'
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClient } from './lib/queryClient'

const router = getRouter()

const publishableKey = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY

const rootElement = document.getElementById('app')!

if (!rootElement.innerHTML) {
  const root = ReactDOM.createRoot(rootElement)
  root.render(
    <ClerkProvider
      publishableKey={publishableKey}
      appearance={{
        variables: {
          colorPrimary: '#294b75',
          colorBackground: '#ffffff',
          colorForeground: '#202d40',
          colorInputForeground: '#202d40',
          fontFamily: "'DM Sans Variable', sans-serif",
          borderRadius: '0.5rem',
        },
        elements: {
          card: 'shadow-sm',
          headerTitle: 'font-heading text-3xl font-normal',
          headerSubtitle: 'text-ink',
          formButtonPrimary: 'bg-blue hover:bg-ink',
          footerActionLink: 'text-copper hover:underline',
          formFieldLabel: 'text-ink font-medium',
          formFieldInput: 'border-ink/50',
        },
      }}
    >
      <QueryClientProvider client={queryClient}>
        <RouterProvider router={router} />
      </QueryClientProvider>
    </ClerkProvider>,
  )
}
