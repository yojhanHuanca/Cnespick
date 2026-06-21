import { Link } from "react-router"
import { Play, Ticket } from "lucide-react"
import { MovieCard } from "@/components/movies/MovieCard"
import { movies } from "@/data/movies"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export function HomePage() {
  const featuredMovies = movies.filter((movie) => movie.featured)

  return (
    <section className="space-y-10">
      <Card className="overflow-hidden border-border bg-card">
        <div className="grid min-h-[420px] items-center gap-8 p-8 md:grid-cols-2 md:p-12">
          <CardHeader className="p-0">
            <Badge className="w-fit">Estrenos disponibles</Badge>

            <CardTitle className="text-4xl font-bold tracking-tight md:text-6xl">
              Vive el cine con Cnespick
            </CardTitle>

            <CardDescription className="max-w-xl text-base md:text-lg">
              Descubre películas, revisa sus detalles y compra tus entradas
              desde un solo lugar.
            </CardDescription>

            <CardContent className="flex flex-wrap gap-3 p-0 pt-4">
              <Button asChild>
                <Link to="/movies">
                  <Ticket />
                  Ver películas
                </Link>
              </Button>

              <Button variant="outline" asChild>
                <Link to="/movies/1">
                  <Play />
                  Ver estreno
                </Link>
              </Button>
            </CardContent>
          </CardHeader>

          <Card className="flex min-h-64 items-center justify-center bg-muted">
            <CardContent className="text-center">
              <Play className="mx-auto size-16 text-muted-foreground" />

              <p className="mt-4 text-sm text-muted-foreground">
                Película destacada
              </p>
            </CardContent>
          </Card>
        </div>
      </Card>

      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">
              Películas destacadas
            </h2>
            <p className="text-sm text-muted-foreground">
              Selecciona una película para revisar sus detalles.
            </p>
          </div>

          <Button variant="outline" asChild>
            <Link to="/movies">Ver todas</Link>
          </Button>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredMovies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </section>
    </section>
  )
}
