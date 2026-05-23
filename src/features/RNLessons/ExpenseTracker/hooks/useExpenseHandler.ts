import { useState } from "react";
import { useAppDispatch, useAppSelector } from "../store/store";
import { removeExpense } from "../store/expense-store";
import { RootStackNav } from "../configs/types";

type ManageExpensesNav = RootStackNav<"ManageExpenses">;

export const useExpenseHandler = (navigation: ManageExpensesNav) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const sevenDaysAgo = new Date(today);
  sevenDaysAgo.setDate(today.getDate() - 7);

  const dispatch = useAppDispatch();
  const allExpenses = useAppSelector((state) => state.expenses.expenses)
    .slice()
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const recentExpenses = allExpenses
    .filter((exp) => {
      const expDate = new Date(exp.date + "T00:00:00");
      return expDate >= sevenDaysAgo && expDate <= today;
    })
    .slice()
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const totalRecentAmount = recentExpenses.reduce(
    (acc, item) => acc + Number(item.amount),
    0,
  );

  const totalAmount = allExpenses.reduce(
    (acc, item) => acc + Number(item.amount),
    0,
  );

  const [showDeleteModal, setShowDeleteModal] = useState<boolean>(false);
  const [selectedExpenseId, setSelectedExpenseId] = useState<number | null>(
    null,
  );

  const longPressHandler = (id: number) => {
    setShowDeleteModal(true);
    setSelectedExpenseId(id);
  };

  const confirmDeleteHandler = () => {
    selectedExpenseId && dispatch(removeExpense(selectedExpenseId));
    setSelectedExpenseId(null);
    setShowDeleteModal(false);
  };

  const pressHandler = (id: number) => {
    navigation.navigate("ManageExpenses", { expenseId: id });
  };

  const closeHandler = () => {
    setSelectedExpenseId(null);
    setShowDeleteModal(false);
  };

  return {
    showDeleteModal,
    selectedExpenseId,
    allExpenses,
    recentExpenses,
    totalRecentAmount,
    totalAmount,
    longPressHandler,
    confirmDeleteHandler,
    pressHandler,
    closeHandler,
  };
};
