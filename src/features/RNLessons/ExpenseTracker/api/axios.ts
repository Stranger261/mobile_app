import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "https://native-project-7b43b-default-rtdb.firebaseio.com",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

export default axiosInstance;
