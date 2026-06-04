import { useState } from "react";
import { Alert } from "react-native";

import { CredType } from "../configs/types";
import { useAppDispatch } from "../store/store";
import { isEmailCorrect, isPasswordCorrect } from "../utils/validator";
import { loginUser, signupUser } from "../store/authentication/authThunk";

export const useAuth = () => {
  const dispatch = useAppDispatch();
  const [credentials, setCredentials] = useState<CredType>({
    email: "",
    password: "",
    confirmPassword: "",
  });

  const updateEmail = (text: string) =>
    setCredentials((cred) => ({ ...cred, email: text }));

  const updatePassword = (text: string) =>
    setCredentials((cred) => ({ ...cred, password: text }));

  const updateConfirmPassword = (text: string) =>
    setCredentials((cred) => ({ ...cred, confirmPassword: text }));

  const submitHandler = async (submitType: "login" | "signup") => {
    const isSigningup = submitType === "signup";

    try {
      if (isSigningup) {
        if (credentials.password.length < 6) {
          return Alert.alert(
            "Password not enough",
            "Password must be at least six (6) characters.",
          );
        }

        if (!isEmailCorrect(credentials.email)) {
          return Alert.alert("Oops...", "Please enter a valid email.");
        }

        if (
          !isPasswordCorrect(credentials.password, credentials.confirmPassword)
        ) {
          return Alert.alert("Oops...", "Passwords do not match.");
        }
      }

      await dispatch(
        isSigningup ? signupUser(credentials) : loginUser(credentials),
      ).unwrap();

      if (isSigningup) {
        Alert.alert("Success!", "Registration complete.");
      }
    } catch (error: any) {
      console.log(error);
      Alert.alert(
        "Authentication Failed",
        error?.message ?? "Something went wrong. Please try again later.",
      );
    }
  };

  const logout = async (): Promise<void> => {};

  return {
    credentials,
    updateEmail,
    updatePassword,
    updateConfirmPassword,
    submitHandler,
    logout,
  };
};
