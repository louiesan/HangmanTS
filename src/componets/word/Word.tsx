import { useContext } from "react";
import { gameContext } from "../../gameContext/context";

export default function Word() {
  const { gameState } = useContext(gameContext);
  const word = gameState.word;
  const guessedWord = gameState.guessedWord;
  return (
    <div className="w-fit h-fit flex flex-wrap justify-center gap-2 m-2.5">
      {word?.map((e, i) => (
        <div
          key={i}
          className={`${
            guessedWord.includes(e)
              ? "bg-green-400 text-white"
              : !guessedWord.includes(e) && gameState.status === "looser"
              ? "bg-red-400 text-white"
              : "bg-white"
          } w-9 h-9 sm:w-10 sm:h-10  rounded-md shadow-blue-400 shadow-md border-b font-extrabold border-black content-center text-center`}
        >
          <span
            className={`text-center font-[Poppins] text-lg p-1.5 ${
              (guessedWord.includes(e) && gameState.status === "playing") ||
              gameState.status === "winner" ||
              gameState.status === "looser"
                ? "visible"
                : "hidden"
            }`}
          >
            {e.toUpperCase()}
          </span>
        </div>
      ))}
    </div>
  );
}
