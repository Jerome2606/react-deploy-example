// Interface pour un jeu vidéo
export interface Game {
  id: number;
  name: string;
  background_image: string;
  rating: number;
  rating_top: number;
  ratings_count: number;
  released: string;
  genres: Genre[];
}

// Interface pour un genre de jeu
export interface Genre {
  id: number;
  name: string;
  slug: string;
  games_count?: number;
}

// Interface pour la réponse API (pagination)
export interface ApiResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}
