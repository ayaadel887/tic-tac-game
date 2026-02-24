import Player from "./component/Player";
import "./App.css";
import GameBoard from "./component/GameBord";

function App() {
  return (
    <main>
      <div id="game-container">
        <ol id="players">
          <Player name="aya" symbol="x" />
          <Player name="player 2" symbol="O" />
        </ol>
        {/* <ol id="players"> */}
        <GameBoard />
      </div>
      LOG
    </main>
  );
}

export default App;
