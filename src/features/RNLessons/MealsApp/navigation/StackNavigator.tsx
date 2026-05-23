import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { RootStackParamList } from "../configs/types";

import DrawerNavigation from "./DrawerNavigator";

import MealsOverviewScreen from "../screens/MealsOverviewScreen";
import MealDetailScreen from "../screens/MealDetailScreen";

const Stack = createNativeStackNavigator<RootStackParamList>();

const StackNavigator = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        contentStyle: { backgroundColor: "#3f2f25" },
        headerTintColor: "#fff",
        headerStyle: { backgroundColor: "#351401" },
        animation: "slide_from_right",
      }}
    >
      <Stack.Screen
        name="DrawerScreen"
        component={DrawerNavigation}
        options={{ headerShown: false }}
      />
      <Stack.Screen name="MealsOverview" component={MealsOverviewScreen} />
      <Stack.Screen
        name="MealDetail"
        component={MealDetailScreen}
        options={{ title: "About the Meal" }}
      />
    </Stack.Navigator>
  );
};

export default StackNavigator;
