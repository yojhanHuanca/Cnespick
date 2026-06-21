import { Link } from "react-router"

import { Button } from "@/components/ui/button"

export function Navbar() {
  return (
    <header className="border-b border-border">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        <Link to="/" className="text-xl font-bold tracking-tight">
          Cnespick
        </Link>

        <nav className="flex items-center gap-2">
          <Button variant="ghost" asChild>
            <Link to="/">Inicio</Link>
          </Button>

          <Button variant="ghost" asChild>
            <Link to="/movies">Películas</Link>
          </Button>
        </nav>
      </div>
    </header>
  )
}