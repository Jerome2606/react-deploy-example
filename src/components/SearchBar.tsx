import { useState, useEffect } from "react";
import styles from "./styles/SearchBar.module.css";

interface SearchBarProps {
  onSearch: (query: string) => void;
  placeholder?: string;
}

export const SearchBar = ({ onSearch, placeholder = "Search games..." }: SearchBarProps) => {
  const [inputValue, setInputValue] = useState("");

  // Debounce : attendre 500ms après la dernière frappe
  useEffect(() => {
    const timeout = setTimeout(() => {
      onSearch(inputValue);
    }, 500);

    return () => clearTimeout(timeout);
  }, [inputValue, onSearch]);

  return (
    <div className={styles.searchBar}>
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder={placeholder}
        className={styles.input}
      />
      {inputValue && (
        <button
          onClick={() => setInputValue("")}
          className={styles.clearButton}
          aria-label="Clear search"
        >
          ✕
        </button>
      )}
    </div>
  );
};
