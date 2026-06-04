import { ActivityIndicator, Button, StyleSheet, View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { AuthenticationNavProp } from "../../configs/types";
import AuthForm from "../../component/forms/AuthForm";
import { useAuth } from "../../hooks/useAuth";
import { useAppSelector } from "../../store/store";
import LoadingOverlay from "../../../../../shared/components/ui/LoadingOverlay";

const LoginScreen = () => {
  const navigation = useNavigation<AuthenticationNavProp>();
  const pressHandler = () => {
    navigation.replace("Signup");
  };
  const isLoggingIn = useAppSelector(
    (state) => state.authentication.isLoggingIn,
  );

  const {
    credentials,
    updateEmail,
    updatePassword,
    updateConfirmPassword,
    submitHandler,
  } = useAuth();

  if (isLoggingIn) {
    return <LoadingOverlay message="Logging in." />;
  }

  return (
    <View style={style.root}>
      <View style={style.formCont}>
        <AuthForm
          changeConfirmPasswordHandler={updateConfirmPassword}
          changeEmailHandler={updateEmail}
          changePasswordHandler={updatePassword}
          credentials={credentials}
          formType="login"
          onSubmit={submitHandler}
        />
      </View>
      <Button title="Signup" onPress={pressHandler} />
    </View>
  );
};

export default LoginScreen;

const style = StyleSheet.create({
  root: {
    padding: 30,
    gap: 20,
  },
  formCont: {},
});
