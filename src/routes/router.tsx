import { createBrowserRouter } from "react-router"

import { MainLayout } from "@/components/layout/MainLayout"
import { HomePage } from "@/pages/HomePage"
import { MovieDetailPage } from "@/pages/MovieDetailPage"
import { MoviesPage } from "@/pages/MoviesPage"
import { NotFoundPage } from "@/pages/NotFoundPage"

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: "movies",
        element: <MoviesPage />,
      },
      {
        path: "movies/:movieId",
        element: <MovieDetailPage />,
      },
      {
        path: "*",
        element: <NotFoundPage />,
      },
    ],
  },
]) 