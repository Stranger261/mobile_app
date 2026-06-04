import { createAsyncThunk } from "@reduxjs/toolkit";
import { LoginParam, SignupParam, UserData } from "../../configs/types";
import authApi from "../../api/authApi";
import axios from "axios";

export const loginUser = createAsyncThunk<UserData, LoginParam>(
  "authentication/login",
  async ({ email, password }, thunkAPI) => {
    try {
      const res = await authApi.loginUser({ email, password });

      return res;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        return thunkAPI.rejectWithValue(
          error.response?.data?.error?.message ?? error.message,
        );
      }
      return thunkAPI.rejectWithValue("Unknown error");
    }
  },
);

export const signupUser = createAsyncThunk<UserData, SignupParam>(
  "authentication/signup",
  async ({ email, password }, thunkAPI) => {
    try {
      const res = await authApi.signupUser({ email, password });

      return res;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        return thunkAPI.rejectWithValue(
          error.response?.data?.error?.message ?? error.message,
        );
      }

      return thunkAPI.rejectWithValue("Unknown error");
    }
  },
);
