import { useContext, useEffect, useState } from "react";
import { gameContext } from "../../gameContext/context";
import { Lightbulb, X } from "lucide-react";

export default function KeyBoard() {
  const { gameState, setGuessed, showHint } = useContext(gameContext);
  const winner = gameState.status === "winner";
  const looser = gameState.status === "looser";
  const [hintShower, setHintShower] = useState(false);
  const [animation, setAnimation] = useState<boolean>(false);
  useEffect(() => {
    if (!gameState.hintShowed) setHintShower(false);
  }, [gameState.hintShowed]);
  function hundleHint() {
    if (gameState.score < 10 && !gameState.hintShowed)
      alert("You need at least 10 points to get a hint");
    if (gameState.score >= 10 || gameState.hintShowed) {
      setHintShower(true);
      showHint();
    }
  }
  const keys = [
    "a",
    "b",
    "c",
    "d",
    "e",
    "f",
    "g",
    "h",
    "i",
    "j",
    "k",
    "l",
    "m",
    "n",
    "o",
    "p",
    "q",
    "r",
    "s",
    "t",
    "u",
    "v",
    "w",
    "x",
    "y",
    "z",
  ];

  useEffect(() => {
    gameState.chances < 6 && setAnimation(true);
  }, [gameState.chances]);
  return (
    <div className="w-full  h-fit ">
      <div className="w-xs h-fit flex items-center justify-between justify-self-center">
        <div className="w-fit h-fit px-1.5 py-1 rounded-md bg-blue-400/80 drop-shadow-xs backdrop-blur-lg capitalize font-[Poppins] drop-shadow-black">
          {gameState.category}
        </div>
        <button
          key={gameState.chances}
          className={` relative overflow-hidden
  before:content-[''] before:absolute before:top-0 before:left-0
  before:h-full before:w-full
  before:bg-linear-to-r before:from-transparent before:via-white/90 before:to-transparent
  ${
    animation ? "animate-grow before:animate-shine" : " before:opacity-0"
  } flex flex-nowrap items-center justify-center gap-1 w-fit h-fit px-1.5 py-1 rounded-md drop-shadow-xs capitalize font-[Poppins] cursor-pointer drop-shadow-black bg-blue-400`}
          onClick={hundleHint}
          onAnimationEnd={() => setAnimation(false)}
          disabled={winner || looser}
        >
          <Lightbulb />
          hint
        </button>
      </div>
      {hintShower && (
        <div className="w-fit h-fit justify-self-center gap-2.5 m-2.5 shadow-black shadow-xs flex items-center justify-between bg-white/90 rounded-md  px-1.5 text-center italic font-[Poppins]">
          Hint: "{gameState.hint}"
          <X
            onClick={() => setHintShower(false)}
            size={20}
            className="text-red-400 bg-red-200 rounded-full cursor-pointer"
          />
        </div>
      )}
      <div className="w-fit justify-self-center h-fit grid grid-cols-7 grid-rows-4 items-center justify-between gap-2 p-2">
        {keys.map((e, i) => (
          <button
            key={i}
            value={e}
            disabled={gameState.guessedWord.includes(e) || winner || looser}
            onClick={() => {
              setGuessed(e);
            }}
            className={`w-10 h-10 font-[Karla] border-2  shadow-md shadow-blue-300 rounded-sm ${
              gameState.guessedWord.includes(e) && gameState.word.includes(e)
                ? "cursor-auto bg-green-400"
                : gameState.guessedWord.includes(e) &&
                  !gameState.word.includes(e)
                ? "cursor-auto bg-red-400"
                : "cursor-pointer bg-white"
            }`}
          >
            {e.toUpperCase()}
          </button>
        ))}
      </div>
    </div>
  );
}
