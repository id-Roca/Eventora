import { createFileRoute } from '@tanstack/react-router'
import Hero from '#/components/Hero'

export const Route = createFileRoute('/__public/')({ component: Home })

function Home() {
  return <div >

<Hero></Hero>

  </div>
}
