import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { ExpensesType } from "../configs/types";

interface ExpensesState {
  expenses: ExpensesType[];
  isLoading: boolean;
  error: string | null;
}

const initialState: ExpensesState = {
  expenses: [],
  isLoading: false,
  error: null,
};

const expensesSlice = createSlice({
  name: "expenses",
  initialState,
  reducers: {
    addExpense: (state, action: PayloadAction<Omit<ExpensesType, "id">>) => {
      const newExpense = {
        id: Date.now(),
        ...action.payload,
      };
      state.expenses.push(newExpense);
    },

    updateExpense: (state, action: PayloadAction<ExpensesType>) => {
      const index = state.expenses.findIndex(
        (expense) => expense.id === action.payload.id,
      );

      if (index !== -1) {
        state.expenses[index] = action.payload;
      }
    },

    removeExpense: (state, action: PayloadAction<number>) => {
      state.expenses = state.expenses.filter(
        (exp) => exp.id !== action.payload,
      );
    },
  },
});

export const { addExpense, updateExpense, removeExpense } =
  expensesSlice.actions;

export default expensesSlice.reducer;
