import { NavigatorScreenParams } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { BottomTabNavigationProp } from "@react-navigation/bottom-tabs";

export type RootStackParamList = {
  ExpensesOverview: NavigatorScreenParams<BottomParamList>;
  ManageExpenses: undefined | { expenseId: string };
};

export type BottomParamList = {
  RecentExpenses: undefined;
  AllExpenses: undefined;
};

export type RootStackNav<T extends keyof RootStackParamList> =
  NativeStackNavigationProp<RootStackParamList, T>;

export type BottomTabNav<T extends keyof BottomParamList> =
  BottomTabNavigationProp<BottomParamList, T>;

export type ExpensesType = {
  id: string;
  description: string;
  date: string;
  amount: string;
};

export type ExpenseParam = Omit<ExpensesType, "id">;
