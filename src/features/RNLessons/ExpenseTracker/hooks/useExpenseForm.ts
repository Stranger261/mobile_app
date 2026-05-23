import { useState } from "react";
import { Alert } from "react-native";
import { ExpensesType } from "../configs/types";
import { formatDate } from "../utils/dateFormatter";

export const useExpenseForm = (selectedExpense?: ExpensesType) => {
  const [expenseData, setExpenseData] = useState<ExpensesType>({
    id: selectedExpense?.id || Math.floor(Math.random() * 1000),
    description: selectedExpense?.description || "",
    date: selectedExpense?.date ? formatDate(selectedExpense.date) : "",
    amount: selectedExpense?.amount?.toString() || "",
  });

  const setDescription = (text: string) =>
    setExpenseData((prev) => ({ ...prev, description: text }));

  const setAmount = (text: string) => {
    const cleaned = text.replace(/[^0-9.]/g, "");
    if (cleaned.split(".").length > 2) return;
    setExpenseData((prev) => ({ ...prev, amount: cleaned }));
  };

  const setDate = (date: string) =>
    setExpenseData((prev) => ({ ...prev, date }));

  const validate = (): boolean => {
    if (!expenseData.description.trim()) {
      Alert.alert("Missing Info", "Please enter a description.");
      return false;
    }
    if (!expenseData.amount || parseFloat(expenseData.amount) <= 0) {
      Alert.alert("Missing Info", "Please enter a valid amount.");
      return false;
    }
    if (!expenseData.date) {
      Alert.alert("Missing Info", "Please select a date.");
      return false;
    }
    return true;
  };

  return { expenseData, setDescription, setAmount, setDate, validate };
};
