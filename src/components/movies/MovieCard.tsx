import { Link } from "react-router"

import { AspectRatio } from "@/components/ui/aspect-ratio"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import type { Movie } from "@/types/movie"

interface MovieCardProps {
  movie: Movie
}

export function MovieCard({ movie }: MovieCardProps) {
  return (
    <Card className="overflow-hidden pt-0">
      <AspectRatio ratio={2 / 3}>
        <img
          src={movie.posterUrl}
          alt={`Póster de ${movie.title}`}
          className="h-full w-full object-cover"
        />
      </AspectRatio>

      <CardHeader>
        <div className="flex items-start justify-between gap-3">
          <CardTitle className="line-clamp-1">{movie.title}</CardTitle>
          <Badge variant="secondary">{movie.rating}</Badge>
        </div>

        <p className="text-sm text-muted-foreground">
          {movie.genre} · {movie.duration} min
        </p>
      </CardHeader>

      <CardContent>
        <p className="line-clamp-2 text-sm text-muted-foreground">
          {movie.description}
        </p>
      </CardContent>

      <CardFooter className="flex items-center justify-between">
        <span className="font-semibold">S/ {movie.price.toFixed(2)}</span>

        <Button asChild>
          <Link to={`/movies/${movie.id}`}>Ver detalle</Link>
        </Button>
      </CardFooter>
    </Card>
  )
}