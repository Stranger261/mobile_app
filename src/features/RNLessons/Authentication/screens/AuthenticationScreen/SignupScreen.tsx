import { Button, StyleSheet, Text, View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { AuthenticationNavProp } from "../../configs/types";
import { useAuth } from "../../hooks/useAuth";
import AuthForm from "../../component/forms/AuthForm";
import { useAppSelector } from "../../store/store";
import LoadingOverlay from "../../../../../shared/components/ui/LoadingOverlay";

const SignupScreen = () => {
  const navigate = useNavigation<AuthenticationNavProp>();

  const pressHandler = () => navigate.replace("Login");

  const isSigningup = useAppSelector(
    (state) => state.authentication.isSigningup,
  );

  const {
    credentials,
    updateEmail,
    updatePassword,
    updateConfirmPassword,
    submitHandler,
  } = useAuth();

  if (isSigningup) {
    return <LoadingOverlay message="Signing up..." />;
  }

  return (
    <View style={style.root}>
      <View style={style.formCont}>
        <AuthForm
          changeConfirmPasswordHandler={updateConfirmPassword}
          changeEmailHandler={updateEmail}
          changePasswordHandler={updatePassword}
          credentials={credentials}
          formType="signup"
          onSubmit={() => submitHandler("signup")}
        />
      </View>
      <Text>
        Already have an Account?
        <Button title="Login" onPress={pressHandler} />
      </Text>
    </View>
  );
};

export default SignupScreen;

const style = StyleSheet.create({
  root: {
    padding: 30,
    gap: 20,
  },
  formCont: {},
});
