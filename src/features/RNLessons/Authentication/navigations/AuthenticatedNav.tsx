import { Pressable } from "react-native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Ionicons from "@react-native-vector-icons/ionicons";

import { AuthenticatedParamList } from "../configs/types";
import HomeScreen from "../screens/AuthenticatedScreen/HomeScreen";
import SettingsScreen from "../screens/AuthenticatedScreen/SettingsScreen";
import { useAppDispatch } from "../store/store";
import { logout } from "../store/authentication/authSlice";

const Bottom = createBottomTabNavigator<AuthenticatedParamList>();

const AuthenticatedNav = () => {
  const dispatch = useAppDispatch();
  const logoutHandler = () => dispatch(logout());
  return (
    <Bottom.Navigator
      screenOptions={{
        headerTintColor: "#000",
        headerRight: ({ tintColor }) => (
          <Pressable onPress={logoutHandler}>
            <Ionicons name="exit" size={24} color={tintColor} />
          </Pressable>
        ),

        headerRightContainerStyle: {
          paddingRight: 10,
        },
      }}
    >
      <Bottom.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarIcon: ({ size, color }) => (
            <Ionicons name="home" size={size} color={color} />
          ),
        }}
      />
      <Bottom.Screen
        name="Settings"
        component={SettingsScreen}
        options={{
          tabBarIcon: ({ size, color }) => (
            <Ionicons name="code" size={size} color={color} />
          ),
        }}
      />
    </Bottom.Navigator>
  );
};

export default AuthenticatedNav;
