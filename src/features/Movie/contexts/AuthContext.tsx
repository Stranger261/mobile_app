import { createContext, ReactNode, useContext, useState } from "react";
import { CredentialsType, UserType } from "../configs/types";

type AuthContextType = {
  register: (data: CredentialsType) => Promise<void>;
  login: (data: CredentialsType) => Promise<void>;
  logout: () => Promise<void>;
  currentUser: UserType | null;
};

const AuthContext = createContext<AuthContextType>({} as AuthContextType);

export const AuthContextProvider = ({ children }: { children: ReactNode }) => {
  const [currentUser, setCurrentUser] = useState<UserType | null>(null);

  const login = async (data: CredentialsType) => {};
  const register = async (data: CredentialsType) => {};
  const logout = async () => {};

  const value: AuthContextType = {
    currentUser,
    login,
    register,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
