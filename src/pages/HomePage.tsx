import { Link } from "react-router"
import { ArrowRight, CalendarDays, Clock, Play, Sparkles, Star, Ticket } from "lucide-react"

import { MovieCard } from "@/components/movies/MovieCard"
import { movies } from "@/data/movies"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

export function HomePage() {
  const featuredMovies = movies.filter((movie) => movie.featured)
  const heroMovie = featuredMovies[0] ?? movies[0]
  const startingPrice = Math.min(...movies.map((movie) => movie.price))
  const totalRuntime = Math.round(
    movies.reduce((total, movie) => total + movie.duration, 0) / movies.length
  )

  return (
    <section className="space-y-14">
      <section className="grid min-h-[520px] items-center gap-10 overflow-hidden py-6 lg:grid-cols-[1.05fr_0.95fr] lg:py-10">
        <div className="max-w-3xl space-y-8">
          <div className="space-y-5">
            <Badge variant="secondary" className="gap-1.5 px-3 py-1">
              <Sparkles className="size-3.5" />
              Cartelera renovada
            </Badge>

            <div className="space-y-4">
              <h1 className="text-4xl font-bold tracking-tight text-balance md:text-6xl">
                Elige tu próxima película sin perderte en la cartelera
              </h1>

              <p className="max-w-2xl text-base leading-7 text-muted-foreground md:text-lg">
                Explora estrenos, compara horarios y encuentra rápido la función
                que encaja con tu noche de cine.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <Button size="lg" asChild>
              <Link to="/movies">
                <Ticket />
                Ver cartelera
              </Link>
            </Button>

            <Button size="lg" variant="outline" asChild>
              <Link to={`/movies/${heroMovie.id}`}>
                <Play />
                Película destacada
              </Link>
            </Button>
          </div>

          <div className="grid max-w-2xl gap-3 sm:grid-cols-3">
            <div className="rounded-lg border border-border/70 bg-muted/30 p-4">
              <p className="flex items-center gap-2 text-sm text-muted-foreground">
                <CalendarDays className="size-4" />
                Estrenos
              </p>
              <p className="mt-2 text-2xl font-semibold">{movies.length}</p>
            </div>

            <div className="rounded-lg border border-border/70 bg-muted/30 p-4">
              <p className="flex items-center gap-2 text-sm text-muted-foreground">
                <Ticket className="size-4" />
                Desde
              </p>
              <p className="mt-2 text-2xl font-semibold">
                S/ {startingPrice.toFixed(2)}
              </p>
            </div>

            <div className="rounded-lg border border-border/70 bg-muted/30 p-4">
              <p className="flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="size-4" />
                Duración media
              </p>
              <p className="mt-2 text-2xl font-semibold">{totalRuntime} min</p>
            </div>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="absolute inset-x-8 top-10 h-72 rounded-full bg-primary/15 blur-3xl" />

          <div className="relative grid grid-cols-[0.72fr_1fr] items-end gap-4">
            <div className="space-y-4 pb-8">
              {featuredMovies.slice(1, 3).map((movie) => (
                <Link
                  key={movie.id}
                  to={`/movies/${movie.id}`}
                  className="group block overflow-hidden rounded-lg border border-border bg-card transition-transform hover:-translate-y-1"
                >
                  <img
                    src={movie.posterUrl}
                    alt={`Póster de ${movie.title}`}
                    className="aspect-[2/3] w-full object-cover transition-transform group-hover:scale-105"
                  />
                </Link>
              ))}
            </div>

            <Link
              to={`/movies/${heroMovie.id}`}
              className="group relative block overflow-hidden rounded-lg border border-border bg-card shadow-2xl shadow-black/30"
            >
              <img
                src={heroMovie.posterUrl}
                alt={`Póster de ${heroMovie.title}`}
                className="aspect-[2/3] w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />

              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background via-background/80 to-transparent p-5 pt-20">
                <Badge className="gap-1.5">
                  <Star className="size-3.5" />
                  Destacada
                </Badge>

                <h2 className="mt-3 text-xl font-semibold">
                  {heroMovie.title}
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  {heroMovie.genre} · {heroMovie.duration} min
                </p>
              </div>
            </Link>
          </div>
        </div>
      </section>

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
            <Link to="/movies">
              Ver todas
              <ArrowRight />
            </Link>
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
