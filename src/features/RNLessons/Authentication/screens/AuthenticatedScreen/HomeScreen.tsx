import { Text, View } from "react-native";
import { useAppSelector } from "../../store/store";
import LoadingOverlay from "../../../../../shared/components/ui/LoadingOverlay";

const HomeScreen = () => {
  const { isLoggingIn, isAuthenticated, userData } = useAppSelector(
    (state) => state.authentication,
  );
  console.log("homescreen", userData);
  if (isLoggingIn) {
    return <LoadingOverlay message="Logging in..." />;
  }
  return (
    <View>
      <Text>
        {isAuthenticated
          ? "authenticated ka pre"
          : "di ka pa authenticated tanga"}
      </Text>

      <Text>{userData?.email}</Text>
      <Text>{userData?.idToken}</Text>
    </View>
  );
};

export default HomeScreen;
