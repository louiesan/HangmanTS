import { useContext } from "react";
import { gameContext } from "../../gameContext/context";
import winImg from "../../assets/rakas.gif";
import losImg from "../../assets/bkaya.gif";

export default function Result() {
  const { gameState, resetGame, newGame } = useContext(gameContext);

  return (
    <div className="w-xs h-fit bg-white/90 backdrop-blur-lg flex items-center justify-center shadow-blue-200 shadow-md absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 p-2.5 rounded-md border-2 border-black flex-col">
      {gameState.status === "winner" ? (
        <div className="w-fit h-fit flex flex-col gap-2.5 items-center ">
          <img
            className="w-32 h-32 rounded-full border-2"
            src={winImg}
            alt="RA9as Img"
          />
          <h2 className="text-xl font-bold font-[Karla]">You Win!</h2>
          <button
            className="w-fit h-fit px-2.5 py-1.5 rounded-md bg-blue-400 text-white font-[Poppins] cursor-pointer"
            onClick={newGame}
          >
            NEW GAME
          </button>
        </div>
      ) : (
        <div className="w-fit h-fit flex flex-col gap-2.5 items-center ">
          <img
            className="w-32 h-32 rounded-full border-2"
            src={losImg}
            alt="bkay Img"
          />
          <h2 className="text-xl font-bold font-[Karla]">You Lost!</h2>
          <p className="text-sm font-normal text-gray-600 font-[Poppins]">
            The correct word was: {gameState.word.join("")}
          </p>
          <button
            className="w-fit h-fit px-2.5 py-1.5 rounded-md bg-red-400 text-white font-[Poppins] cursor-pointer"
            onClick={resetGame}
          >
            RESET GAME
          </button>
        </div>
      )}
    </div>
  );
}
