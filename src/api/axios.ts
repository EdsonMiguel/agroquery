import axios from "axios";

export const api = axios.create({
  baseURL: import.meta.env.VITE_AGROQUERY_API_URL,
});
