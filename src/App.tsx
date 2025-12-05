import { useContext } from "react";
import "./App.css";
import Draw from "./componets/draw/Draw";
import KeyBoard from "./componets/keyboard/KeyBoard";
import Word from "./componets/word/Word";
import { gameContext } from "./gameContext/context";
import Result from "./componets/winOrLost/Result";
function App() {
  const { gameState } = useContext(gameContext);
  return (
    <>
      {gameState.status !== "playing" && <Result />}
      <div
        className={`w-full h-full ${
          gameState.status !== "playing" ? "blur-lg" : ""
        } transition-all duration-300 ease-in-out `}
      >
        <header className="w-full h-fit p-2.5 flex justify-between border-b-2 border-white items-center">
          <h1 className="text-xl sm:text-2xl font-bold font-[Poppins] text-black">
            Hangman Game
          </h1>
          <div className="w-fit h-fit flex items-center justify-center gap-2.5">
            <h2 className="text-xl sm:text-2xl font-bold font-[Poppins]">
              Score:
            </h2>
            <h4 className="text-xl sm:text-2xl font[Karla] font-bold">
              {gameState.score}
            </h4>
          </div>
        </header>
        <div className="w-full h-full grid grid-cols-1 sm:grid-cols-2 justify-center items-center p-2.5 gap-2.5">
          <Draw />
          <div className="w-full h-fit flex flex-col items-center justify-center">
            <Word />
            <KeyBoard />
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
