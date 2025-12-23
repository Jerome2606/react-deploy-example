# 🎮 Demo - GameList Application

This is a **working demo** of the GameList exercise built step-by-step following the exercise instructions.

## ✅ What's Implemented

All features from the exercise guide are fully implemented:

### Core Features
- ✅ **TypeScript** - Complete type safety with Game, Genre, ApiResponse interfaces
- ✅ **Custom Hooks** - useGames and useGenres with proper cleanup
- ✅ **API Service** - Mock data implementation (no real API key needed)
- ✅ **Components** - GameCard, GameList, SearchBar, GenreFilter, LanguageSwitcher
- ✅ **CSS Modules** - Scoped styling for all components
- ✅ **i18n** - French/English translations with react-i18next
- ✅ **Search** - Debounced search (500ms delay)
- ✅ **Filter** - Genre filtering
- ✅ **Loading States** - Proper UX with loading/error/empty states
- ✅ **AbortController** - Cleanup in useEffect to prevent memory leaks

## 🎯 Key Differences from Real Implementation

### Mock Data Instead of Real API
- The `api.ts` service uses **mock data** with 20 pre-defined games
- No API key required - perfect for testing and learning
- Includes a simulated network delay (500ms) to mimic real API behavior
- Filters work on the mock data (genre and search)

### Mock Games Included
- Grand Theft Auto V
- The Witcher 3: Wild Hunt
- Portal 2
- Tomb Raider
- Portal
- Left 4 Dead 2
- The Elder Scrolls V: Skyrim
- Red Dead Redemption 2
- God of War
- Life is Strange
- Borderlands 2
- Fall Guys
- Minecraft
- Fallout 4
- Marvel's Spider-Man
- Terraria
- The Walking Dead
- BioShock Infinite
- Limbo
- Half-Life 2

### Mock Genres
- Action
- Indie
- Adventure
- RPG
- Shooter
- Puzzle

## 🚀 How to Run

```bash
# Install dependencies (if not already done)
npm install

# Start dev server
npm run dev

# Open http://localhost:5173
```

## 🧪 What to Test

1. **Search Functionality**
   - Type "portal" → Should show Portal and Portal 2
   - Type "zelda" → Should show "No games found"
   - Notice the debounce (500ms delay)

2. **Genre Filtering**
   - Click "Action" → Shows only action games
   - Click "Puzzle" → Shows Portal, Portal 2, Limbo, etc.
   - Click "All Games" → Shows all 20 games

3. **Language Switching**
   - Click 🇫🇷 → Interface switches to French
   - Click 🇬🇧 → Interface switches to English
   - All text updates: header, buttons, messages

4. **Loading States**
   - Refresh page → See "Loading games..." for 500ms
   - Change filter → Brief loading state

5. **Responsive Design**
   - Resize browser window
   - Mobile view: Single column grid
   - Desktop: Multi-column grid (auto-fill)

## 📁 Project Structure

```
demo/
├── src/
│   ├── components/
│   │   ├── GameCard.tsx
│   │   ├── GameList.tsx
│   │   ├── GenreFilter.tsx
│   │   ├── SearchBar.tsx
│   │   ├── LanguageSwitcher.tsx
│   │   └── styles/
│   │       ├── GameCard.module.css
│   │       ├── GameList.module.css
│   │       ├── GenreFilter.module.css
│   │       ├── SearchBar.module.css
│   │       └── LanguageSwitcher.module.css
│   ├── hooks/
│   │   ├── useGames.ts
│   │   └── useGenres.ts
│   ├── services/
│   │   └── api.ts              # Mock API with 20 games
│   ├── types/
│   │   └── game.ts
│   ├── locales/
│   │   ├── en.json
│   │   └── fr.json
│   ├── i18n.ts
│   ├── App.tsx
│   ├── App.css
│   ├── main.tsx
│   └── vite-env.d.ts
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## 🎓 Learning Points

### 1. Custom Hooks Pattern
```typescript
// useGames encapsulates fetch logic
const { games, loading, error } = useGames(selectedGenre, searchQuery);
```

### 2. AbortController for Cleanup
```typescript
useEffect(() => {
  const controller = new AbortController();

  // Fetch logic...

  return () => controller.abort(); // Cleanup!
}, [dependencies]);
```

### 3. Debounce Pattern
```typescript
useEffect(() => {
  const timeout = setTimeout(() => {
    onSearch(inputValue);
  }, 500);

  return () => clearTimeout(timeout);
}, [inputValue]);
```

### 4. CSS Modules
```typescript
import styles from "./GameCard.module.css";
<div className={styles.card}>
```

### 5. i18n with react-i18next
```typescript
const { t, i18n } = useTranslation();
<h1>{t("header.title")}</h1>
<button onClick={() => i18n.changeLanguage("fr")}>
```

## 🔧 To Convert to Real API

To use the real RAWG API instead of mock data:

1. Get API key from https://rawg.io/
2. Create `.env` file:
   ```
   VITE_RAWG_API_KEY=your_api_key_here
   ```
3. Update `src/services/api.ts`:
   ```typescript
   const API_BASE_URL = "https://api.rawg.io/api";
   const API_KEY = import.meta.env.VITE_RAWG_API_KEY;

   export const fetchGames = async (genre, search, page) => {
     const params = new URLSearchParams({
       key: API_KEY,
       page: page.toString(),
       page_size: "20",
     });

     if (genre) params.append("genres", genre);
     if (search) params.append("search", search);

     const response = await fetch(`${API_BASE_URL}/games?${params}`);
     return response.json();
   };
   ```

## 🎉 Success!

This demo proves that all the steps in the exercise guide work correctly. Students can follow the same steps to build their own version from scratch.

**Note**: This demo uses mock data to make it easier to test without needing an API key. The structure and patterns are identical to what you'd use with a real API.
