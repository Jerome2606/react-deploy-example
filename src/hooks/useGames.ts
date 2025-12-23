import { useState, useEffect } from "react";
import type { Game } from "../types/game";
import { fetchGames } from "../services/api";

interface UseGamesReturn {
  games: Game[];
  loading: boolean;
  error: string | null;
}

export const useGames = (genre?: string, search?: string): UseGamesReturn => {
  const [games, setGames] = useState<Game[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // AbortController pour cleanup
    const controller = new AbortController();

    const loadGames = async () => {
      setLoading(true);
      setError(null);

      try {
        const data = await fetchGames(genre, search);

        // Vérifier si le composant est toujours monté
        if (!controller.signal.aborted) {
          setGames(data.results);
        }
      } catch (err) {
        if (!controller.signal.aborted) {
          setError(err instanceof Error ? err.message : "Failed to load games");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    loadGames();

    // Cleanup function
    return () => controller.abort();
  }, [genre, search]); // Relancer si genre ou search change

  return { games, loading, error };
};
