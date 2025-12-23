import type { Game } from "../types/game";
import styles from "./styles/GameCard.module.css";

interface GameCardProps {
  game: Game;
}

export const GameCard = ({ game }: GameCardProps) => {
  // Afficher les étoiles en fonction de la note
  const renderStars = () => {
    const stars = Math.round(game.rating); // 4.47 → 4 étoiles
    return "⭐".repeat(stars);
  };

  // Formater la date (2013-09-17 → Sep 2013)
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", { year: "numeric", month: "short" });
  };

  return (
    <div className={styles.card}>
      <img
        src={game.background_image}
        alt={game.name}
        className={styles.image}
      />
      <div className={styles.content}>
        <h3 className={styles.title}>{game.name}</h3>

        <div className={styles.rating}>
          {renderStars()} <span className={styles.ratingValue}>{game.rating.toFixed(1)}</span>
        </div>

        <div className={styles.genres}>
          {game.genres.map((genre) => (
            <span key={genre.id} className={styles.genre}>
              {genre.name}
            </span>
          ))}
        </div>

        {game.released && (
          <div className={styles.date}>Released: {formatDate(game.released)}</div>
        )}
      </div>
    </div>
  );
};
