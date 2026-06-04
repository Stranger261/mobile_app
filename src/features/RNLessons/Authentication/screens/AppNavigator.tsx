import { NavigationContainer } from "@react-navigation/native";
import { useAppSelector } from "../store/store";
import AuthenticatedNav from "../navigations/AuthenticatedNav";
import AuthenticationNav from "../navigations/AuthenticationNav";

const AppNavigator = () => {
  const isAuthenticated = useAppSelector(
    (state) => state.authentication.isAuthenticated,
  );

  return (
    <NavigationContainer>
      {isAuthenticated ? <AuthenticatedNav /> : <AuthenticationNav />}
    </NavigationContainer>
  );
};

export default AppNavigator;
