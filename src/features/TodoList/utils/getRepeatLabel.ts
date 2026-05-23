import { normalizedWord } from "../../../shared/utils/normalizedWord";
import { TodoDetails } from "./../configs/types";

export const getRepeatLabel = (todoDetails: TodoDetails | null) => {
  return todoDetails?.repeated.length === 0
    ? "Only once"
    : todoDetails?.repeated.length === 7
      ? "Every day"
      : todoDetails?.repeated.map((day) => normalizedWord(day)).join(", ");
};
