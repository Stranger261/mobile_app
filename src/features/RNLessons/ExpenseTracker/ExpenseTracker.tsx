import { StatusBar } from "expo-status-bar";
import { PersistGate } from "redux-persist/integration/react";
import { Provider } from "react-redux";

import { persistor, store } from "./store/store";
import AppNavigator from "./navigation/AppNavigator";

const ExpenseTracker = () => {
  return (
    <>
      <Provider store={store}>
        <PersistGate loading={null} persistor={persistor}>
          <StatusBar style="inverted" hidden />
          <AppNavigator />
        </PersistGate>
      </Provider>
    </>
  );
};

export default ExpenseTracker;
