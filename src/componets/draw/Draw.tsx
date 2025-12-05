import { useContext } from "react";
import { gameContext } from "../../gameContext/context";

export default function Draw() {
  const { gameState } = useContext(gameContext);
  const STAND = (
    <div className="w-24 bg-black h-2 absolute bottom-60 left-11"></div>
  );
  const GRAPPER = (
    <div className="w-2 bg-black h-5 absolute bottom-56  left-[calc(36px+96px)]"></div>
  );
  const HEAD = (
    <div className="w-8 border-4 border-black rounded-full h-8 absolute bottom-49 left-30"></div>
  );
  const BODY = (
    <div className="w-1.5 rounded-full  bg-black h-25 absolute bottom-25 left-33"></div>
  );
  const ARMS = (
    <>
      {" "}
      <div className="w-1.5 rounded-full rotate-30  bg-black h-13 absolute bottom-37 left-30"></div>
      <div className="w-1.5 rounded-full -rotate-30  bg-black h-13 absolute bottom-37 left-36"></div>
    </>
  );
  const LEGS = (
    <>
      {" "}
      <div className="w-1.5 rounded-full rotate-30  bg-black h-13 absolute bottom-15 left-30"></div>
      <div className="w-1.5 rounded-full -rotate-30  bg-black h-13 absolute bottom-15 left-36"></div>
    </>
  );
  const DRAWARR = [STAND, GRAPPER, HEAD, BODY, ARMS, LEGS];

  return (
    <div className="w-full h-72 border-2 sm:h-full flex items-center relative bg-white rounded-md shadow-blue-200 shadow-md">
      <div className=" absolute top-1 right-1 px-1.5 py-1 rounded-md bg-blue-400/80 drop-shadow-xs backdrop-blur-lg capitalize font-[Poppins] drop-shadow-black">
        Chances: {gameState.chances}
      </div>
      <div className="w-full max-w-xs h-full relative flex items-center justify-start p-2.5">
        <div className="w-2 bg-black h-56 absolute bottom-4 left-11"></div>
        <div className="w-20 bg-black h-2 rounded-lg self-end"></div>
        {DRAWARR.map(
          (e, i) => i <= DRAWARR.length - 1 - gameState.chances && e
        )}
      </div>
    </div>
  );
}
