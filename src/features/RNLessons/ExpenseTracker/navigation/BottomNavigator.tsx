import { useNavigation } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Ionicons from "@react-native-vector-icons/ionicons";
import { BottomParamList, RootStackNav } from "../configs/types";

import RecentExpenses from "../screens/RecentExpenses";
import AllExpenses from "../screens/AllExpenses";

import { GlobalStyles } from "../configs/constants/styles";
import IconButton from "../components/IconButton";

const BottomTabs = createBottomTabNavigator<BottomParamList>();

const ExpensesOverview = () => {
  const navigation = useNavigation<RootStackNav<"ManageExpenses">>();

  return (
    <BottomTabs.Navigator
      screenOptions={() => ({
        sceneStyle: { backgroundColor: GlobalStyles.colors.primary800 },
        // headers
        headerStyle: { backgroundColor: GlobalStyles.colors.primary500 },
        headerTintColor: "#fff",

        tabBarStyle: { backgroundColor: GlobalStyles.colors.primary500 },
        tabBarActiveTintColor: GlobalStyles.colors.accent500,

        headerRight: ({ tintColor }) => (
          <IconButton
            icon="add"
            color={tintColor}
            onPress={() => navigation.navigate("ManageExpenses")}
          />
        ),
        headerRightContainerStyle: {
          paddingRight: 10,
        },
      })}
    >
      <BottomTabs.Screen
        name="RecentExpenses"
        component={RecentExpenses}
        options={{
          title: "Recent Expences",
          tabBarLabel: "Recent",
          tabBarIcon: ({ size, color }) => (
            <Ionicons name="hourglass" size={size} color={color} />
          ),
        }}
      />
      <BottomTabs.Screen
        name="AllExpenses"
        component={AllExpenses}
        options={{
          title: "All Expences",
          tabBarIcon: ({ size, color }) => (
            <Ionicons name="calendar" size={size} color={color} />
          ),
        }}
      />
    </BottomTabs.Navigator>
  );
};

export default ExpensesOverview;
