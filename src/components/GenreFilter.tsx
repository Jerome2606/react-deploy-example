import { useGenres } from "../hooks/useGenres";
import styles from "./styles/GenreFilter.module.css";

interface GenreFilterProps {
  selectedGenre: string;
  onGenreChange: (genre: string) => void;
}

export const GenreFilter = ({ selectedGenre, onGenreChange }: GenreFilterProps) => {
  const { genres, loading, error } = useGenres();

  if (loading) return <div className={styles.loading}>Loading genres...</div>;
  if (error) return <div className={styles.error}>Failed to load genres</div>;

  return (
    <div className={styles.genreFilter}>
      <button
        className={selectedGenre === "" ? styles.active : ""}
        onClick={() => onGenreChange("")}
      >
        All Games
      </button>
      {genres.map((genre) => (
        <button
          key={genre.id}
          className={selectedGenre === genre.slug ? styles.active : ""}
          onClick={() => onGenreChange(genre.slug)}
        >
          {genre.name}
        </button>
      ))}
    </div>
  );
};
