import { Provider } from "react-redux";
import { StatusBar } from "expo-status-bar";
import { NavigationContainer } from "@react-navigation/native";

import { store } from "../store/redux/store";
import StackNavigator from "./StackNavigator";

const AppNavigator = () => {
  return (
    // <FavoriteContextProvider>
    <Provider store={store}>
      <StatusBar style="dark" hidden />
      <NavigationContainer>
        <StackNavigator />
      </NavigationContainer>
    </Provider>
    // </FavoriteContextProvider>
  );
};

export default AppNavigator;
