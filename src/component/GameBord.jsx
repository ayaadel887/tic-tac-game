import { useState } from "react";
import { intialGameBoard } from "../constant";

export default function GameBoard({ onSelectSquire, activePlayerSymbol }) {
  const [gameBoard, setGameBoard] = useState(intialGameBoard);

  const handelSelectSquire = (rowIndex, cellIndex) => () => {
    setGameBoard((prevGameBoard) => {
      const updatedBoard = [
        ...prevGameBoard.map((innerArray) => [...innerArray]),
      ];

      updatedBoard[rowIndex][cellIndex] = activePlayerSymbol;

      return updatedBoard;
    });
    onSelectSquire();
  };

  return (
    <ol id="game-board">
      {gameBoard.map((row, rowIndex) => (
        <li key={rowIndex}>
          <ol>
            {row.map((playerSymbol, cellIndex) => (
              <li key={cellIndex}>
                <button
                  onClick={handelSelectSquire(
                    rowIndex,
                    cellIndex,
                    playerSymbol,
                  )}
                >
                  {/* <button
                  onClick={handleGameBoardChange(
                    rowIndex,
                    cellIndex,
                    playerSymbol,
                  )}
                > */}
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
