// src/api/axiosPublic.js
import axios from "axios";

const axiosPublic = axios.create({
  // .env: NEXT_PUBLIC_API_BASE=https://tortaxi.se
  baseURL: process.env.NEXT_PUBLIC_API_BASE || "https://tortaxi.se",
  headers: { Accept: "application/json" },
});

export default axiosPublic;
