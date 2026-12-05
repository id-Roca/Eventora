import { Outlet, createFileRoute } from '@tanstack/react-router'
import Navbar from '#/components/Navbar.comp'
import Footer from '#/components/Footer.comp'

export const Route = createFileRoute('/__public')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <>
      <div className="min-h-dvh flex flex-col">
        <Navbar />
        <div className="flex-1">
          <Outlet />
        </div>
        <Footer />
      </div>
    </>
  )
}
