import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { RootStackParamList } from "../configs/types";
import { GlobalStyles } from "../configs/constants/styles";

import ExpensesOverview from "./BottomNavigator";
import ManageExpenses from "../screens/ManageExpenses";

const Stack = createNativeStackNavigator<RootStackParamList>();

const StackNavigator = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        contentStyle: { backgroundColor: GlobalStyles.colors.primary800 },
        // headers
        headerStyle: { backgroundColor: GlobalStyles.colors.primary500 },
        headerTintColor: "#fff",
      }}
    >
      <Stack.Screen
        name="ExpensesOverview"
        component={ExpensesOverview}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="ManageExpenses"
        component={ManageExpenses}
        options={{ presentation: "modal" }}
      />
    </Stack.Navigator>
  );
};

export default StackNavigator;
