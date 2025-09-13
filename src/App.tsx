import { useState } from "react";
import "./App.css";

function App() {
  //Set array as ["", "", "", "", "", "", "", "", ""]
  const [board, setBoard] = useState<(null | string)[]>(Array(9).fill(null));

  const [isXTurn, setIsXTurn] = useState(true);

  const winningCombinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],

    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],

    [0, 4, 8],
    [2, 4, 6],
  ];

  function getWinner(square: (null | string)[]) {
    for (const combination of winningCombinations) {
      //extract winning combination and assign to a,b,c
      const [a, b, c] = combination;

      if (square[a] && square[a] === square[b] && square[a] === square[c]) {
        return square[a];
      }
    }
    return null;
  }

  function handleSquareClick(index: number) {
    //if already clicked or winner exists, return
    if (board[index] || getWinner(board)) {
      return;
    }

    //update board with X or O
    const updatedBoard = [...board];
    updatedBoard[index] = isXTurn ? "X" : "O";
    setBoard(updatedBoard);
    setIsXTurn(!isXTurn);
  }

  function getGameStatus() {
    const winner = getWinner(board);
    if (winner) {
      return `Winner: ${winner}`;
    } else if (board.every((square) => square !== null)) {
      return "It's a Draw!";
    } else {
      return `Next Turn: ${isXTurn ? "X" : "O"}`;
    }
  }

  function resetGame() {
    setBoard(Array(9).fill(null));
    setIsXTurn(true);
  }

  return (
    <div className="absolute left-0 top-0 min-h-screen min-w-screen bg-slate-800 flex flex-col items-center justify-center text-white">
      <div className="w-full max-w-[400px] mx-5">
        <h1 className="text-5xl font-semibold text-white mb-8 text-center">
          Tic Tac Toe
        </h1>

        {/* Display game status */}
        <div
          className={`text-center mb-6 ${
            getWinner(board)
              ? "text-2xl font-bold text-green-500 animated-bounce"
              : "text-xl text-white"
          }`}
        >
          {getGameStatus()}
        </div>

        {/* Display Game board */}
        <div className="grid grid-cols-3 gap-1 rounded-xl overflow-hidden mb-6">
          {board.map((square, index) => (
            <button
              key={index}
              onClick={() => handleSquareClick(index)}
              className={`w-full h-32 flex bg-gray-500 rounded-md font-light  transform-colors duration-200 items-center justify-center cursor-pointer hover:bg-gray-700 focus:outline-none focus:ring-0 focus:bg-gray-500 active:bg-gray-500 ${
                square === "X" ? "text-white" : "text-slate-400"
              } ${
                square ? "cursor-not-allowed bg-gray-700 hover:bg-gray-700" : ""
              }`}
              style={{ outline: "none", boxShadow: "none" }}
            >
              <span className="text-3xl font-bold">{square}</span>
            </button>
          ))}
        </div>
        <button
          className="w-50% mt-8 bg-white text-black rounded py-3 font-semibold transform transition-transform duration-100 hover:scale-110"
          onClick={resetGame}
        >
          Restart Game
        </button>
      </div>
    </div>
  );
}

export default App;
