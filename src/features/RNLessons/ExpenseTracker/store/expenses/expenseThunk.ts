import { createAsyncThunk } from "@reduxjs/toolkit";
import { ExpenseParam, ExpensesType } from "../../configs/types";
import expenseApi from "../../api/expenseApi";

export const addExpenseAsync = createAsyncThunk<ExpensesType, ExpenseParam>(
  "expenses/addExpense",
  async (expenseData: ExpenseParam, thunkAPI) => {
    try {
      const response = await expenseApi.storeExpense(expenseData);

      return response;
    } catch (error) {
      return thunkAPI.rejectWithValue("Failed to add expense.");
    }
  },
);

export const getExpenseAsync = createAsyncThunk<ExpensesType[], void>(
  "expenses/getExepnses",
  async (_, thunkAPI) => {
    try {
      const response = await expenseApi.getExpenses();

      return response;
    } catch (error) {
      return thunkAPI.rejectWithValue("Failed to fetch expenses.");
    }
  },
);

export const updateExpenseAsync = createAsyncThunk<ExpensesType, ExpensesType>(
  "expenses/updateExpenses",
  async (updatedData: ExpensesType, thunkAPI) => {
    try {
      const response = await expenseApi.updateExpense(updatedData.id, {
        ...updatedData,
      });

      return response;
    } catch (error) {
      return thunkAPI.rejectWithValue("Failed to update expenses.");
    }
  },
);

export const deleteExpenseAsync = createAsyncThunk<string, string>(
  "expenses/deleteExpenses",
  async (expenseId: string, thunkAPI) => {
    try {
      await expenseApi.deleteExpense(expenseId);

      return expenseId;
    } catch (error) {
      return thunkAPI.rejectWithValue("Failed to delete expenses.");
    }
  },
);
