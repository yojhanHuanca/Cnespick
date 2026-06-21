import { Badge } from "@/components/ui/badge"
import { MovieCard } from "@/components/movies/MovieCard"
import { movies } from "@/data/movies"

export function MoviesPage() {
  return (
    <section>
      <div className="mb-8">
        <Badge variant="secondary">Cartelera</Badge>

        <h1 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
          Todas las películas
        </h1>

        <p className="mt-2 text-muted-foreground">
          Explora nuestra cartelera y revisa los detalles de cada película.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </section>
  )
}