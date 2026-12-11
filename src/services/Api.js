import axios from "axios";

// The site reads all data from the backend API, which reads it from MongoDB.
const rawBaseURL = import.meta.env.VITE_API_BASE_URL;
const baseURL = !rawBaseURL || rawBaseURL === "/" ? "/api" : rawBaseURL;

const api = axios.create({
  baseURL,
});

export const getMenuData = async () => {
  const response = await api.get("/menu");
  return response.data;
};

export const getNewsData = async () => {
  const response = await api.get("/news");
  return response.data;
};

export default api;
