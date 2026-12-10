import axios from "axios";

const baseURL = import.meta.env.VITE_API_BASE_URL || "/";
const menuEndpoint = import.meta.env.VITE_MENU_ENDPOINT || "data/coffees.json";

const api = axios.create({
  baseURL,
});

export const getCoffeesData = async () => {
  const response = await api.get(menuEndpoint, {
    params: { t: Date.now() },
  });
  return response.data;
};

export default api;
