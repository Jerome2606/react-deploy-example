import { GameList } from "./components/GameList";
import "./App.css";
import "./i18n"; // Important : initialiser i18n

function App() {
  return (
    <div className="App">
      <GameList />
    </div>
  );
}

export default App;
