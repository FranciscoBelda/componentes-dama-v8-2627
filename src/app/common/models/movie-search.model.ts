export interface MovieSearch {
  _id: string
  title: string
  year: number
  director: string
  plot: string
  poster: string
  genres: string[]
  imdb: Imdb
  createdAt: string
  updatedAt: string
}

export interface Imdb {
  rating: number
  votes: number
}
