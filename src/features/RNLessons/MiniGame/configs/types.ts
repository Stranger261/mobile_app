export type Direction = "higher" | "lower";
export type Role = "giver" | "guessor" | null;

export type GuessorProp = {
  rollRandNum: () => void;
  startGuessingHandler: () => void;
};

export type GiverProp = {
  enteredNumber: string;
  resetHandler: () => void;
  confirmHandler: () => void;
  onChangeTextHandler: (text: string) => void;
};

export type StartGameProp = GiverProp & GuessorProp;
