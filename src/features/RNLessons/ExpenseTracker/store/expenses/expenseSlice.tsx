import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { ExpensesType } from "../../configs/types";
import {
  addExpenseAsync,
  deleteExpenseAsync,
  getExpenseAsync,
  updateExpenseAsync,
} from "./expenseThunk";

interface ExpensesState {
  expenses: ExpensesType[];

  // loading state
  isFetching: boolean;
  isSubmitting: boolean;
  isDeleting: boolean;

  error: string | null;
}

const initialState: ExpensesState = {
  expenses: [],
  isFetching: false,
  isSubmitting: false,
  isDeleting: false,
  error: null,
};

const expensesSlice = createSlice({
  name: "expenses",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getExpenseAsync.pending, (state) => {
        state.isFetching = true;
        state.error = null;
      })
      .addCase(getExpenseAsync.fulfilled, (state, action) => {
        state.isFetching = false;
        state.expenses = action.payload;
      })
      .addCase(getExpenseAsync.rejected, (state, action) => {
        state.isFetching = false;
        state.error = action.payload as string;
      });

    builder
      .addCase(addExpenseAsync.pending, (state) => {
        state.isSubmitting = true;
        state.error = null;
      })
      .addCase(addExpenseAsync.fulfilled, (state, action) => {
        state.isSubmitting = false;

        state.expenses.push(action.payload);
      })
      .addCase(addExpenseAsync.rejected, (state, action) => {
        state.isSubmitting = false;

        state.error = action.payload as string;
      });

    builder
      .addCase(updateExpenseAsync.pending, (state) => {
        state.isSubmitting = true;
        state.error = null;
      })
      .addCase(updateExpenseAsync.fulfilled, (state, action) => {
        state.isSubmitting = false;

        const index = state.expenses.findIndex(
          (expense) => expense.id === action.payload.id,
        );
        if (index !== -1) {
          state.expenses[index] = action.payload;
        }
      })
      .addCase(updateExpenseAsync.rejected, (state, action) => {
        state.isSubmitting = false;
        state.error = action.payload as string;
      });

    builder
      .addCase(deleteExpenseAsync.pending, (state) => {
        state.isDeleting = true;
        state.error = null;
      })
      .addCase(deleteExpenseAsync.fulfilled, (state, action) => {
        state.isDeleting = false;
        console.log(action.payload);
        state.expenses = state.expenses.filter(
          (exp) => exp.id !== action.payload,
        );
      })
      .addCase(deleteExpenseAsync.rejected, (state, action) => {
        state.isDeleting = false;
        state.error = action.payload as string;
      });
  },
});

// export const {  } = expensesSlice.actions;

export default expensesSlice.reducer;
