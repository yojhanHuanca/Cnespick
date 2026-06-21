import { useQuery } from "@tanstack/react-query"

import {
  getMovieById,
  getMovies,
} from "@/services/movies.service"

export const movieQueryKeys = {
  all: ["movies"] as const,
  detail: (movieId: number) => ["movies", movieId] as const,
}

export function useMovies() {
  return useQuery({
    queryKey: movieQueryKeys.all,
    queryFn: getMovies,
  })
}

export function useMovie(movieId: number) {
  return useQuery({
    queryKey: movieQueryKeys.detail(movieId),
    queryFn: () => getMovieById(movieId),
    enabled: Number.isInteger(movieId) && movieId > 0,
  })
}