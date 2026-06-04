import axios from "axios";

export const axiosInstance = axios.create({
  baseURL: `https://identitytoolkit.googleapis.com/v1`,
  timeout: 1000,
  headers: {
    "Content-Type": "application/json",
  },
});
