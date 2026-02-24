import { useState } from "react";
import { intialGameBoard } from "../constant";

export default function GameBoard() {
  const [gameBoard, setGameBoard] = useState(intialGameBoard);

  // updated in  imutatable way
  const handleGameBoardChange = (rowIndex, cellIndex) => {
    setGameBoard((prevGameBoard) => {
      const updatedBoard = [
        ...prevGameBoard.map((innerArray) => [...innerArray]),
      ];

      updatedBoard[rowIndex][cellIndex] = "X";

      return updatedBoard;
    });
  };

  return (
    <ol id="game-board">
      {gameBoard.map((row, rowIndex) => (
        <li key={rowIndex}>
          <ol>
            {row.map((playerSymbol, cellIndex) => (
              <li key={cellIndex}>
                <button
                  onClick={() => handleGameBoardChange(rowIndex, cellIndex)}
                >
                  {playerSymbol}
                </button>
              </li>
            ))}
          </ol>
        </li>
      ))}
    </ol>
  );
}
