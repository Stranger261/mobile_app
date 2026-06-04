import { Button, StyleSheet, View } from "react-native";
import Input from "../ui/Input";
import { CredType } from "../../configs/types";

type AuthType = "login" | "signup";

type AuthFormProp = {
  changeEmailHandler: (text: string) => void;
  changePasswordHandler: (text: string) => void;
  changeConfirmPasswordHandler: (text: string) => void;
  credentials: CredType;
  formType: AuthType;
  onSubmit: (submitType: AuthType) => void;
};

const AuthForm = ({
  credentials,
  changeEmailHandler,
  changePasswordHandler,
  changeConfirmPasswordHandler,
  formType,
  onSubmit,
}: AuthFormProp) => (
  <View style={styles.container}>
    <View style={styles.input}>
      <Input
        onChangeHandler={changeEmailHandler}
        placeholder="Email"
        value={credentials.email}
      />
    </View>

    <View style={styles.input}>
      <Input
        onChangeHandler={changePasswordHandler}
        placeholder="Password"
        value={credentials.password}
      />
    </View>

    {formType === "signup" && (
      <View style={styles.input}>
        <Input
          onChangeHandler={changeConfirmPasswordHandler}
          placeholder="Confirm Password"
          value={credentials.confirmPassword}
        />
      </View>
    )}

    <View>
      <Button
        title={formType === "signup" ? "Signup" : "Login"}
        onPress={() => onSubmit(formType === "signup" ? "signup" : "login")}
      />
    </View>
  </View>
);

export default AuthForm;

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#6a0543b4",
    paddingHorizontal: 12,
    paddingVertical: 24,
    gap: 10,
    borderRadius: 8,
  },

  input: {
    backgroundColor: "#eb8ed3",
  },
});
