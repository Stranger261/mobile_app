import { useEffect, useState } from "react";
import { generateNumberBetween } from "../util/generateRandomNumber";
import { Alert } from "react-native";
import { Direction, Role } from "../configs/types";

type ScreenMode = "pick" | "start" | "game" | "over";
type roleTypes = "guessor" | "giver";
type DirectionFeedbackType = "lower" | "higher" | "";

export const useGuessState = () => {
  const [screen, setScreen] = useState<ScreenMode>("pick");
  const [role, setRole] = useState<Role | null>(null);
  const [enteredNumber, setEnteredNumber] = useState<string>("");

  const [parsedNumber, setParsedNumber] = useState<number>(0);
  const [maxNumber, setMaxNumber] = useState<number>(99);
  const [minNumber, setMinNumber] = useState<number>(1);

  const [currentGuess, setCurrentGuess] = useState<number>(0);
  const [guessCount, setGuessCount] = useState<number>(0);
  const [guessRounds, setGuessRounds] = useState<number[]>([]);
  const [directionFeedback, setDirectionFeedback] =
    useState<DirectionFeedbackType>("");

  const updateEnteredNumber = (value: string) => setEnteredNumber(value);
  const updateScreen = (screen: ScreenMode) => setScreen(screen);
  const updateRole = (role: Role) => setRole(role);

  // choosing role
  const choosingRoleHandler = (role: roleTypes) => {
    updateScreen("start");
    updateRole(role);
  };

  // role === giver
  const startHandler = () => {
    const chosenNumber = Number(enteredNumber);

    if (!enteredNumber || chosenNumber <= 0 || chosenNumber > 99) {
      return Alert.alert(
        "Invalid number!",
        "Number has to be a number between 1 and 99.",
        [{ text: "Okay", style: "destructive", onPress: resetHandler }],
      );
    }

    setParsedNumber(chosenNumber);
    const guessNum = generateNumberBetween({
      max: maxNumber,
      min: minNumber,
      exclude: chosenNumber,
    });
    setCurrentGuess(guessNum);
    setGuessRounds((prev) => [...prev, guessNum]);

    setGuessCount((prev) => prev + 1);
    setScreen("game");
  };

  const nextGuessHandler = (direction: Direction) => {
    if (
      (direction === "higher" && currentGuess > parsedNumber) ||
      (direction === "lower" && currentGuess < parsedNumber)
    ) {
      return Alert.alert(
        "Cheater!",
        `You should not cheat. your chosen number is already ${direction === "higher" ? "higher" : "lower"} than the number.`,
      );
    }

    let newMin = direction === "higher" ? currentGuess + 1 : minNumber;
    let newMax = direction === "lower" ? currentGuess : maxNumber;

    if (direction === "higher") {
      setMinNumber(newMin);
    } else {
      setMaxNumber(newMax);
    }

    const newGuess = generateNumberBetween({
      min: newMin,
      max: newMax,
      exclude: currentGuess,
    });

    if (newGuess === parsedNumber && newGuess !== 0 && parsedNumber !== 0) {
      gameOverHandler();
    }

    setCurrentGuess(newGuess);
    setGuessRounds((prev) => [newGuess, ...prev]);
    setGuessCount((prev) => prev + 1);
  };

  const resetHandler = () => {
    setEnteredNumber("");
    setParsedNumber(0);
    setGuessCount(0);
    setMaxNumber(99);
    setMinNumber(1);
    setCurrentGuess(0);
    setGuessRounds([]);
    setScreen("pick");
    setDirectionFeedback("");
  };

  // role === guessor
  const startGuessingHandler = () => {
    updateScreen("game");
  };

  const rollRandNum = () => {
    const randNum = generateNumberBetween({
      min: minNumber,
      max: maxNumber,
      exclude: 100,
    });
    setParsedNumber(randNum);
  };

  const guessHandler = () => {
    const parsedGuess = Number(enteredNumber);

    if (guessRounds.includes(parsedGuess)) {
      return Alert.alert("Oops!", "You already guess using this number.", [
        {
          text: "Okay",
          style: "destructive",
          onPress: () => setEnteredNumber(""),
        },
      ]);
    }

    setGuessCount((prev) => prev + 1);
    setGuessRounds((prev) => [parsedGuess, ...prev]);
    setCurrentGuess(parsedGuess);
    setDirectionFeedback(parsedGuess > parsedNumber ? "lower" : "higher");

    if (parsedGuess === parsedNumber) {
      gameOverHandler();
    }

    setEnteredNumber("");
  };

  const gameOverHandler = () => {
    setScreen("over");
    return Alert.alert("Win!", "You got it.", [
      { text: "Yey!", style: "destructive" },
    ]);
  };

  useEffect(() => {
    if (role === "guessor") {
      rollRandNum();
    }
  }, [role]);

  return {
    enteredNumber,
    role,
    screen,
    parsedNumber,
    maxNumber,
    minNumber,
    currentGuess,
    guessCount,
    guessRounds,
    directionFeedback,
    updateEnteredNumber,
    updateScreen,
    startHandler,
    resetHandler,
    nextGuessHandler,
    gameOverHandler,
    updateRole,

    // for guessor
    startGuessingHandler,
    guessHandler,
    rollRandNum,

    // for choosing role
    choosingRoleHandler,
  };
};
