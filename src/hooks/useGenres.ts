import { useState, useEffect } from "react";
import type { Genre } from "../types/game";
import { fetchGenres } from "../services/api";

interface UseGenresReturn {
  genres: Genre[];
  loading: boolean;
  error: string | null;
}

export const useGenres = (): UseGenresReturn => {
  const [genres, setGenres] = useState<Genre[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    const loadGenres = async () => {
      try {
        const data = await fetchGenres();
        if (!controller.signal.aborted) {
          setGenres(data.results);
        }
      } catch (err) {
        if (!controller.signal.aborted) {
          setError(err instanceof Error ? err.message : "Failed to load genres");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    loadGenres();
    return () => controller.abort();
  }, []); // Charge une seule fois

  return { genres, loading, error };
};
