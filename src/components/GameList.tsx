import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useGames } from "../hooks/useGames";
import { GameCard } from "./GameCard";
import { GenreFilter } from "./GenreFilter";
import { SearchBar } from "./SearchBar";
import { LanguageSwitcher } from "./LanguageSwitcher";
import styles from "./styles/GameList.module.css";

export const GameList = () => {
  const { t } = useTranslation();
  const [selectedGenre, setSelectedGenre] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const { games, loading, error } = useGames(selectedGenre, searchQuery);

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1>{t("header.title")}</h1>
        <LanguageSwitcher />
        <SearchBar onSearch={setSearchQuery} placeholder={t("header.search")} />
      </header>

      <GenreFilter selectedGenre={selectedGenre} onGenreChange={setSelectedGenre} />

      {loading && <div className={styles.loading}>{t("states.loading")}</div>}

      {error && <div className={styles.error}>{t("states.error")}: {error}</div>}

      {!loading && !error && games.length === 0 && (
        <div className={styles.empty}>{t("states.noGames")}</div>
      )}

      {!loading && !error && games.length > 0 && (
        <div className={styles.grid}>
          {games.map((game) => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>
      )}
    </div>
  );
};
