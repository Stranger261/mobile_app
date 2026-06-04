import { ExpenseParam, ExpensesType } from "../configs/types";
import axiosInstance from "./axios";

type ExpenseProp = Omit<ExpensesType, "id">;

class ExpenseApi {
  async getExpenses(): Promise<ExpensesType[]> {
    const response = await axiosInstance.get("/expenses.json");

    if (!response.data) {
      return [];
    }

    const expenses: ExpensesType[] = [];

    for (const key in response.data) {
      expenses.push({
        id: key,
        ...response.data[key],
      });
    }

    return expenses;
  }

  async storeExpense(expenseData: ExpenseProp): Promise<ExpensesType> {
    const response = await axiosInstance.post("/expenses.json", expenseData);

    return {
      id: response.data?.name,
      ...expenseData,
    };
  }

  async updateExpense(
    expenseId: string,
    updatedData: ExpenseParam,
  ): Promise<ExpensesType> {
    const response = await axiosInstance.put(
      `/expenses/${expenseId}.json`,
      updatedData,
    );

    return {
      id: response.data?.name,
      ...updatedData,
    };
  }

  async deleteExpense(expenseId: string): Promise<string> {
    await axiosInstance.delete(`/expenses/${expenseId}.json`);

    return expenseId;
  }
}

export default new ExpenseApi();
