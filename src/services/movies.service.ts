import { api } from "@/services/api"
import type { Movie } from "@/types/movie"

export async function getMovies(): Promise<Movie[]> {
  const response = await api.get<Movie[]>("data/movies.json")

  return response.data
}

export async function getMovieById(movieId: number): Promise<Movie> {
  const movies = await getMovies()

  const movie = movies.find(
    (currentMovie) => currentMovie.id === movieId,
  )

  if (!movie) {
    throw new Error("Película no encontrada")
  }

  return movie
}