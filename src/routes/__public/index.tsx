import { createFileRoute } from '@tanstack/react-router'
import Hero from '#/components/Hero'
import JoinCommunity from '#/components/JoinCommunity'

export const Route = createFileRoute('/__public/')({ component: Home })

function Home() {
  return <div >

<Hero></Hero>
<JoinCommunity></JoinCommunity>

  </div>
}
