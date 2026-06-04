import { NavigationContainer } from "@react-navigation/native";
import StackNav from "./StackNav";

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <StackNav />
    </NavigationContainer>
  );
};

export default AppNavigator;
