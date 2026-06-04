import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { AuthenticationParamList } from "../configs/types";
import LoginScreen from "../screens/AuthenticationScreen/LoginScreen";
import SignupScreen from "../screens/AuthenticationScreen/SignupScreen";

const Stack = createNativeStackNavigator<AuthenticationParamList>();

const AuthenticationNav = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: "#e94e6a" },
        contentStyle: { backgroundColor: "#eb8ed3" },
        headerTintColor: "#fff",
      }}
    >
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Signup" component={SignupScreen} />
    </Stack.Navigator>
  );
};

export default AuthenticationNav;
