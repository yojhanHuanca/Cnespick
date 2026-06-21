import { ArrowLeft, Clock, Ticket } from "lucide-react"
import { Link, useParams } from "react-router"

import { AspectRatio } from "@/components/ui/aspect-ratio"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { movies } from "@/data/movies"

export function MovieDetailPage() {
  const { movieId } = useParams<"movieId">()

  const movie = movies.find(
    (currentMovie) => currentMovie.id === Number(movieId),
  )

  if (!movie) {
    return (
      <section className="py-20 text-center">
        <h1 className="text-3xl font-bold">Película no encontrada</h1>

        <p className="mt-2 text-muted-foreground">
          La película solicitada no existe.
        </p>

        <Button className="mt-6" asChild>
          <Link to="/movies">Volver a películas</Link>
        </Button>
      </section>
    )
  }

  return (
    <section>
      <Button variant="ghost" className="mb-6" asChild>
        <Link to="/movies">
          <ArrowLeft />
          Volver
        </Link>
      </Button>

      <div className="grid gap-8 md:grid-cols-[320px_1fr]">
        <div className="overflow-hidden rounded-xl border">
          <AspectRatio ratio={2 / 3}>
            <img
              src={movie.posterUrl}
              alt={`Póster de ${movie.title}`}
              className="h-full w-full object-cover"
            />
          </AspectRatio>
        </div>

        <div className="flex flex-col justify-center">
          <div className="flex flex-wrap gap-2">
            <Badge>{movie.genre}</Badge>
            <Badge variant="secondary">{movie.rating}</Badge>
          </div>

          <h1 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">
            {movie.title}
          </h1>

          <div className="mt-4 flex items-center gap-2 text-muted-foreground">
            <Clock className="size-4" />
            <span>{movie.duration} minutos</span>
          </div>

          <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
            {movie.description}
          </p>

          <Separator className="my-8" />

          <div className="flex flex-wrap items-center gap-6">
            <div>
              <p className="text-sm text-muted-foreground">Precio</p>
              <p className="text-3xl font-bold">
                S/ {movie.price.toFixed(2)}
              </p>
            </div>

            <Button size="lg">
              <Ticket />
              Comprar entrada
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}