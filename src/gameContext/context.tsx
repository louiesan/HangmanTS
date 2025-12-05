import { createContext, useEffect, useState } from "react";
import { words, type wordy } from "../words";
import correct from "../assets/correct.wav";
import wrong from "../assets/wrong.wav";
import good from "../assets/good.wav";
import haha from "../assets/haha.wav";

export type GameState = {
  score: number;
  chances: number;
  guessedWord: String[];
  word: String[];
  category: string;
  hint: string;
  hintShowed: boolean;
  status: string;
};

export type GameContextType = {
  gameState: GameState;
  setWord: (newWord: wordy) => void;
  setGuessed: (word: string) => void;
  showHint(): void;
  resetGame: () => void;
  newGame: () => void;
};

export const gameContext = createContext({} as GameContextType);

export default function GlobalGame({
  children,
}: {
  children: React.ReactNode;
}) {
  const corrected = new Audio(correct);
  const wronged = new Audio(wrong);
  const gooded = new Audio(good);
  const hahaed = new Audio(haha);
  const [gameState, setGameState] = useState<GameState>({
    score: 0,
    chances: 6,
    guessedWord: [],
    word: [],
    category: "",
    hint: "",
    hintShowed: false,
    status: "playing",
  });

  function hundleChances() {
    setGameState((pre) => ({ ...pre, chances: gameState.chances - 1 }));
  }

  function showHint() {
    if (gameState.hintShowed) return;
    setGameState((pre) => ({
      ...pre,
      score: gameState.score - 10,
      hintShowed: true,
    }));
  }

  function checkWin() {
    if (gameState.word.every((e) => gameState.guessedWord.includes(e))) {
      setGameState((pre) => ({
        ...pre,
        status: "winner",
        score:
          gameState.chances > 4 ? gameState.score + 10 : gameState.score + 20,
      }));
      gooded.play();
    }
  }

  function setWord(newWords: wordy) {
    const random = Math.floor(Math.random() * newWords.length);
    setGameState((pre) => ({
      ...pre,
      word: newWords[random].word.split(""),
      category: newWords[random].category,
      hint: newWords[random].hint,
    }));
  }

  function setGuessed(word: string) {
    if (gameState.guessedWord.includes(word.toLowerCase())) return;
    if (gameState.word.includes(word.toLowerCase())) {
      setGameState((pre) => ({
        ...pre,
        guessedWord: [...gameState.guessedWord, word],
      }));
      corrected.play();
    } else {
      hundleChances();
      setGameState((pre) => ({
        ...pre,
        guessedWord: [...gameState.guessedWord, word],
      }));
      wronged.play();
    }
  }

  function resetGame() {
    setGameState({
      score: gameState.score,
      chances: 6,
      guessedWord: [],
      word: [],
      category: "",
      hint: "",
      hintShowed: false,
      status: "playing",
    });
    setWord(words);
  }

  function newGame() {
    setWord(words);
    setGameState((pre) => ({
      ...pre,
      chances: 6,
      guessedWord: [],
      status: "playing",
      hintShowed: false,
      score: gameState.score,
    }));
  }

  useEffect(() => {
    if (gameState.chances < 1) {
      setGameState((pre) => ({ ...pre, status: "looser" }));
      hahaed.play();
      wronged.play();
      wronged.play();
      hahaed.play();
    }
  }, [gameState.chances]);

  useEffect(() => {
    if (gameState.word.length > 0) checkWin();
  }, [gameState.guessedWord]);

  useEffect(() => {
    setWord(words);
  }, []);

  return (
    <gameContext.Provider
      value={{ gameState, setWord, setGuessed, showHint, resetGame, newGame }}
    >
      {children}
    </gameContext.Provider>
  );
}
