import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { NavigationProp } from "@react-navigation/native";

export type AuthenticationParamList = {
  Login: undefined;
  Signup: undefined;
};

export type AuthenticatedParamList = {
  Home: undefined;
  Settings: undefined;
};

export type AuthenticationNav<T extends keyof AuthenticationParamList> =
  NativeStackNavigationProp<AuthenticationParamList, T>;

export type AuthenticatedNav<T extends keyof AuthenticatedParamList> =
  NativeStackNavigationProp<AuthenticatedParamList, T>;

export type AuthenticationNavProp =
  NativeStackNavigationProp<AuthenticationParamList>;
export type AuthenticatedNavProp =
  NativeStackNavigationProp<AuthenticatedParamList>;

export type UserData = {
  idToken: "";
  email: string;
};

export type LoginParam = {
  email: string;
  password: string;
};

export type SignupParam = LoginParam & {
  confirmPassword: string;
};

export type CredType = {
  email: string;
  password: string;
  confirmPassword: string;
};

export const API_KEY = "AIzaSyBZhrOHNahLGwitPTMw9uyqgJ0Hc-pezDQ";
