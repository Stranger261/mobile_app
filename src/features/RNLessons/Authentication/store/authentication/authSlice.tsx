import { createSlice } from "@reduxjs/toolkit";
import { UserData } from "../../configs/types";
import { loginUser, signupUser } from "./authThunk";

interface AuthState {
  userData: UserData;
  isAuthenticated: boolean;
  isLoggingIn: boolean;
  isSigningup: boolean;
  error: string | null;
}

const initialState: AuthState = {
  userData: { email: "", idToken: "" },
  isAuthenticated: false,
  isLoggingIn: false,
  isSigningup: false,
  error: null,
};

const authSlice = createSlice({
  name: "authentication",
  initialState,
  reducers: {
    logout: (state) => {
      state.isAuthenticated = false;
      state.userData.email = "";
      state.userData.idToken = "";
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.isLoggingIn = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.isLoggingIn = false;
        state.isAuthenticated = true;
        state.userData.email = action.payload.email;
        state.userData.idToken = action.payload.idToken;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.isLoggingIn = false;
        state.error = action.payload as string;
      });

    builder
      .addCase(signupUser.pending, (state) => {
        state.isSigningup = true;
        state.error = null;
      })
      .addCase(signupUser.fulfilled, (state, action) => {
        console.log(action.payload);
        state.isSigningup = false;
        state.isAuthenticated = true;
      })
      .addCase(signupUser.rejected, (state, action) => {
        state.isSigningup = false;
        state.error = action.payload as string;
      });
  },
});

export const { logout } = authSlice.actions;

export default authSlice.reducer;
