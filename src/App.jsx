import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Home.jsx";
import Game from "./Game.jsx";
import Game_medium from "./Game_medium.jsx";
import Game_hard from "./Game_hard.jsx";

function App() {
  return (
    <BrowserRouter basename="/cyberescape.fun" >
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/game" element={<Game />} />
        <Route path="/game_medium" element={<Game_medium />} />
        <Route path="/game_hard" element={<Game_hard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
