import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import { StatusBar } from "expo-status-bar";

import { persistor, store } from "./store/store";
import AppNavigator from "./screens/AppNavigator";

const MainScreen = () => {
  return (
    <>
      <Provider store={store}>
        <PersistGate loading={null} persistor={persistor}>
          <StatusBar style="inverted" hidden />
        </PersistGate>
        <AppNavigator />
      </Provider>
    </>
  );
};

export default MainScreen;
