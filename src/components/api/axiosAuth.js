import axios from "axios";

// .env => NEXT_PUBLIC_API_URL=https://tortaxi.se/api  (no trailing slash)
const axiosAuth = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "https://tortaxi.se/api",
  withCredentials: false,
});

// Attach Bearer token automatically
axiosAuth.interceptors.request.use((config) => {
  const token =
    localStorage.getItem("token") || sessionStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Let the UI handle non-2xx if needed
axiosAuth.defaults.validateStatus = () => true;

export default axiosAuth;
