import { createNativeStackNavigator } from "@react-navigation/native-stack";
import LoginScreen from "./stacks/LoginScreen";
import RegisterScreen from "./stacks/RegisterScreen";
const Stack = createNativeStackNavigator();

export const AuthStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="login" component={LoginScreen} />
      <Stack.Screen name="register" component={RegisterScreen} />
    </Stack.Navigator>
  );
};
