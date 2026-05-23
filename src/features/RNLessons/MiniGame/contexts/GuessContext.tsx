import { createContext, useContext } from "react";
import { useGuessState } from "../hooks/useGuess";

type GuessContextType = ReturnType<typeof useGuessState>;

const GuessContext = createContext<GuessContextType | null>(null);

export const GuessProvider = ({ children }: { children: React.ReactNode }) => {
  const state = useGuessState();
  return (
    <GuessContext.Provider value={state}>{children}</GuessContext.Provider>
  );
};

export const useGuess = () => {
  const ctx = useContext(GuessContext);
  if (!ctx) {
    throw new Error("useGuess must be used inside GuessProvider");
  }
  return ctx;
};
