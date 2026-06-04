import { API_KEY, LoginParam, SignupParam, UserData } from "./../configs/types";
import { axiosInstance } from "./axios";

class AuthApi {
  async loginUser({ email, password }: LoginParam): Promise<UserData> {
    const res = await axiosInstance.post(
      `/accounts:signInWithPassword?key=${API_KEY}`,
      {
        email,
        password,
        returnSecureToken: true,
      },
    );

    return res.data;
  }

  async signupUser({
    email,
    password,
  }: Omit<SignupParam, "confirmPassword">): Promise<UserData> {
    const res = await axiosInstance.post(`/accounts:signUp?key=${API_KEY}`, {
      email,
      password,
      returnSecureToken: true,
    });

    return res.data;
  }

  async getLoggedInUser({ email }: UserData): Promise<UserData> {
    const res = await axiosInstance.get("");

    return res.data;
  }
}

export default new AuthApi();
