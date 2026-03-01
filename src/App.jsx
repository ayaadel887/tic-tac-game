import { useState } from "react";
import Player from "./component/Player";
import GameBoard from "./component/GameBord";
import "./App.css";

function App() {
  const [activePlayer, setActivePlayer] = useState("x");

  const handelSelectSquire = () => {
    setActivePlayer((prevActivePlayer) =>
      prevActivePlayer === "x" ? "O" : "x",
    );
  };

  return (
    <main>
      <div id="game-container">
        <ol id="players" className="highLight-player">
          <Player name="aya" symbol="x" isActive={activePlayer === "x"} />
          <Player name="player 2" symbol="O" isActive={activePlayer === "O"} />
        </ol>
        {/* <ol id="players"> */}
        <GameBoard
          onSelectSquire={handelSelectSquire}
          activePlayerSymbol={activePlayer}
        />
      </div>
      LOG
    </main>
  );
}

export default App;
